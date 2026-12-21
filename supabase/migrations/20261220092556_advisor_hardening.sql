-- Preserve RPC contracts while keeping privileged implementation outside the Data API.
begin;
create schema portal_private;
revoke all on schema portal_private from public;
grant usage on schema portal_private to anon, authenticated;
alter default privileges in schema portal_private revoke execute on functions from public;

do $migration$
declare
  fn record;
  forwarded_args text;
  routine_count integer;
begin
  select count(*) into routine_count from pg_proc p
  join pg_namespace n on n.oid=p.pronamespace
  where n.nspname='public' and p.prosecdef and p.proname in (
    'portal_admin_users','portal_available','portal_can_read_request','portal_command',
    'portal_contacts','portal_delete_entry','portal_entry_visible','portal_role',
    'portal_save_catalog','portal_save_entry','portal_set_role','portal_update_profile');
  if routine_count <> 12 then
    raise exception 'Expected 12 existing privileged RPC implementations; review schema before applying';
  end if;

  for fn in
    select p.proname, p.pronargs, p.provolatile,
      pg_get_function_identity_arguments(p.oid) as identity_args,
      pg_get_function_arguments(p.oid) as declared_args,
      pg_get_function_result(p.oid) as result_type
    from pg_proc p join pg_namespace n on n.oid=p.pronamespace
    where n.nspname='public' and p.prosecdef and p.proname in (
      'portal_admin_users','portal_available','portal_can_read_request','portal_command',
      'portal_contacts','portal_delete_entry','portal_entry_visible','portal_role',
      'portal_save_catalog','portal_save_entry','portal_set_role','portal_update_profile')
    order by p.proname
  loop
    -- Moving the original OID retains its body and policy dependencies.
    execute format('alter function public.%I(%s) set schema portal_private',
      fn.proname, fn.identity_args);
    execute format('revoke all on function portal_private.%I(%s) from public, anon, authenticated',
      fn.proname, fn.identity_args);
    execute format('grant execute on function portal_private.%I(%s) to authenticated',
      fn.proname, fn.identity_args);
    if fn.proname='portal_role' then
      -- Public catalog RLS needs the guest role lookup.
      execute format('grant execute on function portal_private.%I(%s) to anon',
        fn.proname, fn.identity_args);
    end if;

    select coalesce(string_agg('$' || i::text, ', ' order by i), '')
      into forwarded_args from generate_series(1, fn.pronargs) as i;
    execute format(
      'create function public.%I(%s) returns %s language sql %s security invoker set search_path = %L as %L',
      fn.proname, fn.declared_args, fn.result_type,
      case fn.provolatile when 's' then 'stable' when 'i' then 'immutable' else 'volatile' end,
      '', format('select portal_private.%I(%s)',fn.proname,forwarded_args));
    execute format('revoke all on function public.%I(%s) from public, anon, authenticated',
      fn.proname, fn.identity_args);
    execute format('grant execute on function public.%I(%s) to authenticated',
      fn.proname, fn.identity_args);
    if fn.proname='portal_role' then
      execute format('grant execute on function public.%I(%s) to anon',
        fn.proname, fn.identity_args);
    end if;
  end loop;
end
$migration$;

-- Keep the same ownership rule, evaluate the stable caller identity once per query.
alter policy portal_profiles_read on public.portal_profiles
  using (id = (select auth.uid()));

-- No direct access: documents the existing RPC-only audit/idempotency boundary.
create policy portal_operations_deny_direct on public.portal_operations
  for all to anon, authenticated using (false) with check (false);

-- Cover the referencing side for request FK checks and scoped maintenance.
create index portal_operations_request_id on public.portal_operations(request_id);

comment on schema portal_private is
  'Privileged portal RPC implementations. Never add this schema to Data API exposed schemas.';
notify pgrst, 'reload schema';
commit;
