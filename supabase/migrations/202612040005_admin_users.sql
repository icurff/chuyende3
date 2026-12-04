begin;
create function public.portal_admin_users() returns jsonb language plpgsql stable security definer set search_path='' as $$
begin
 if public.portal_role()<>'admin' then raise exception 'Administrator authorization required';end if;
 return (select coalesce(jsonb_agg(jsonb_build_object('id',id,'display_name',display_name,'role',role,'phone',phone) order by display_name),'[]'::jsonb) from public.portal_profiles);
end $$;
create function public.portal_set_role(target_id uuid,new_role text,expected_role text) returns void language plpgsql security definer set search_path='' as $$
declare previous text;
begin
 perform pg_advisory_xact_lock(hashtextextended('portal:roles',0));
 if public.portal_role()<>'admin' then raise exception 'Administrator authorization required';end if;
 if new_role not in ('patient','doctor','reception','admin') then raise exception 'Invalid role';end if;
 select role into previous from public.portal_profiles where id=target_id for update;
 if not found or previous is distinct from expected_role then raise exception 'Role changed; reload before updating';end if;
 if previous='admin' and new_role<>'admin' and (select count(*) from public.portal_profiles where role='admin')<=1 then raise exception 'Cannot demote the last administrator';end if;
 update public.portal_profiles set role=new_role where id=target_id;
end $$;
revoke all on function public.portal_admin_users(),public.portal_set_role(uuid,text,text) from public,anon;
grant execute on function public.portal_admin_users(),public.portal_set_role(uuid,text,text) to authenticated;
commit;
