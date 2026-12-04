-- An Tam Healthcare Portal: schema, authorization and read policies.
begin;
create table public.portal_profiles(
 id uuid primary key references auth.users(id) on delete cascade,
 display_name text not null check(length(btrim(display_name)) between 1 and 120),
 phone text not null default '',
 role text not null default 'patient' check(role in ('patient','reception','doctor','admin')),
 metadata jsonb not null default '{}'::jsonb
);
create or replace function public.portal_role() returns text language sql stable security definer set search_path='' as $$
 select coalesce((select role from public.portal_profiles where id=auth.uid()),'guest')
$$;
create or replace function public.portal_timestamp() returns text language sql stable set search_path='' as $$
 select to_char(timezone('UTC',now()),'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"')
$$;
create function public.portal_new_user() returns trigger language plpgsql security definer set search_path='' as $$
begin
 insert into public.portal_profiles(id,display_name,phone)
 values(new.id,coalesce(nullif(btrim(new.raw_user_meta_data->>'display_name'),''),'Nguoi dung'),coalesce(new.raw_user_meta_data->>'phone',''));
 return new;
end $$;
create trigger portal_auth_user_created after insert on auth.users for each row execute function public.portal_new_user();
create table public.portal_catalog(
 id text primary key check(length(id) between 1 and 100),
 kind text not null check(kind in ('doctor','facility','service')),
 revision integer not null default 1 check(revision>0),
 data jsonb not null check(jsonb_typeof(data)='object' and length(btrim(data->>'name'))>0)
);
create table public.portal_requests(
 id text primary key,
 owner_id uuid not null references public.portal_profiles(id),
 data jsonb not null,
 status text generated always as(data->>'status') stored,
 doctor_id text generated always as(data->>'doctorId') stored references public.portal_catalog(id),
 appointment_date text generated always as(data->>'date') stored,
 confirmed_time text generated always as(data->>'confirmedTime') stored,
 revision integer generated always as((data->>'revision')::integer) stored,
 submission_id text generated always as(data->>'submissionId') stored,
 created_at timestamptz not null default now(),
 unique(owner_id,submission_id),
 check(data->>'id'=id),
 check(status in ('pending','reschedule','reschedule_accepted','reschedule_declined','confirmed','cancelled')),
 check(revision>0 and jsonb_array_length(data->'events')=revision),
 check(appointment_date ~ '^\d{4}-\d{2}-\d{2}$'),
 check((status='confirmed' and confirmed_time is not null) or (status<>'confirmed' and confirmed_time is null))
);
create unique index portal_one_confirmed_slot on public.portal_requests(doctor_id,appointment_date,confirmed_time) where status='confirmed';
create table public.portal_operations(
 actor_id uuid not null references public.portal_profiles(id),
 operation_id text not null,
 command jsonb not null,
 request_id text not null references public.portal_requests(id),
 primary key(actor_id,operation_id)
);
create table public.portal_entries(
 id uuid primary key default gen_random_uuid(),
 kind text not null check(kind in ('family','record','lab','medicine','dose','message','review','checkin','preference','payment')),
 owner_id uuid not null references public.portal_profiles(id),
 peer_id uuid references public.portal_profiles(id),
 revision integer not null default 1 check(revision>0),
 data jsonb not null check(jsonb_typeof(data)='object'),
 created_at timestamptz not null default now()
);
create unique index portal_one_checkin_per_request on public.portal_entries((data->>'requestId')) where kind='checkin';
create unique index portal_one_queue_number on public.portal_entries((data->>'date'),(data->>'queueNumber')) where kind='checkin';
create unique index portal_one_record_per_request on public.portal_entries((data->>'requestId')) where kind='record';
create unique index portal_one_payment_per_request on public.portal_entries(owner_id,(data->>'requestId')) where kind='payment';
create unique index portal_one_dose_per_day on public.portal_entries(owner_id,(data->>'medicineId'),(data->>'date')) where kind='dose';
create index portal_requests_owner on public.portal_requests(owner_id);
create index portal_entries_owner on public.portal_entries(owner_id,kind);
create index portal_entries_peer on public.portal_entries(peer_id) where kind='message';
create function public.portal_can_read_request(request_id text) returns boolean language sql stable security definer set search_path='' as $$
 select exists(select 1 from public.portal_requests r where r.id=request_id and
 (r.owner_id=auth.uid() or public.portal_role() in ('admin','reception') or
 (public.portal_role()='doctor' and exists(select 1 from public.portal_catalog d where d.id=r.doctor_id and d.data->>'userId'=auth.uid()::text))))
$$;
create function public.portal_entry_visible(item public.portal_entries) returns boolean language sql stable security definer set search_path='' as $$
 select case
 when item.kind='review' then coalesce((item.data->>'approved')::boolean,false) or item.owner_id=auth.uid() or public.portal_role()='admin'
 when item.kind='message' then item.owner_id=auth.uid() or item.peer_id=auth.uid()
 when item.kind in ('record','lab') then item.owner_id=auth.uid() or public.portal_role()='admin' or (public.portal_role()='doctor' and public.portal_can_read_request(item.data->>'requestId'))
 when item.kind='checkin' then item.owner_id=auth.uid() or public.portal_can_read_request(item.data->>'requestId')
 else item.owner_id=auth.uid()
 end
$$;
alter table public.portal_profiles enable row level security;
alter table public.portal_catalog enable row level security;
alter table public.portal_requests enable row level security;
alter table public.portal_operations enable row level security;
alter table public.portal_entries enable row level security;
create policy portal_profiles_read on public.portal_profiles for select to authenticated using(id=auth.uid());
create policy portal_catalog_read on public.portal_catalog for select to anon,authenticated using(coalesce((data->>'active')::boolean,true) or public.portal_role() in ('admin','reception','doctor'));
create policy portal_requests_read on public.portal_requests for select to authenticated using(public.portal_can_read_request(id));
create policy portal_entries_read on public.portal_entries for select to authenticated using(public.portal_entry_visible(portal_entries));
revoke all on public.portal_profiles,public.portal_catalog,public.portal_requests,public.portal_operations,public.portal_entries from anon,authenticated;
grant select on public.portal_catalog to anon,authenticated;
grant select on public.portal_profiles,public.portal_requests,public.portal_entries to authenticated;
create function public.portal_contacts() returns jsonb language sql stable security definer set search_path='' as $$
 select coalesce(jsonb_agg(jsonb_build_object('id',p.id,'display_name',p.display_name,'role',p.role)),'[]'::jsonb)
 from public.portal_profiles p where p.id<>auth.uid() and auth.uid() is not null and (
 (p.role='doctor' and exists(select 1 from public.portal_catalog d where d.kind='doctor' and d.data->>'userId'=p.id::text and coalesce((d.data->>'active')::boolean,true)))
 or (public.portal_role()='doctor' and exists(select 1 from public.portal_requests r join public.portal_catalog d on d.id=r.doctor_id where r.owner_id=p.id and d.data->>'userId'=auth.uid()::text))
 or exists(select 1 from public.portal_entries m where m.kind='message' and ((m.owner_id=auth.uid() and m.peer_id=p.id) or (m.peer_id=auth.uid() and m.owner_id=p.id)))
 or public.portal_role() in ('admin','reception'))
$$;
create function public.portal_update_profile(profile_data jsonb) returns void language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null then raise exception 'Authentication required';end if;
 if length(btrim(profile_data->>'displayName')) not between 1 and 120 then raise exception 'Invalid display name';end if;
 update public.portal_profiles set display_name=btrim(profile_data->>'displayName'),
 phone=coalesce(profile_data->>'phone',phone),metadata=coalesce(profile_data->'metadata',metadata) where id=auth.uid();
end $$;
revoke all on function public.portal_new_user() from public,anon,authenticated;
revoke all on function public.portal_contacts(),public.portal_update_profile(jsonb) from public,anon;
grant execute on function public.portal_contacts(),public.portal_update_profile(jsonb) to authenticated;
commit;
