begin;
-- Preserve duplicate payloads as superseded preferences before enforcing one favorite per doctor.
lock table public.portal_entries in share row exclusive mode;
with ranked as (
 select id,first_value(id) over(partition by owner_id,data->>'favoriteDoctorId' order by revision desc,created_at desc,id desc) canonical,
 row_number() over(partition by owner_id,data->>'favoriteDoctorId' order by revision desc,created_at desc,id desc) position
 from public.portal_entries where kind='preference' and nullif(data->>'favoriteDoctorId','') is not null
)
update public.portal_entries e
 set data=(e.data-'favoriteDoctorId')||jsonb_build_object('supersededFavorite',jsonb_build_object('doctorId',e.data->>'favoriteDoctorId','canonicalId',r.canonical,'originalData',e.data)),revision=e.revision+1
 from ranked r where r.id=e.id and r.position>1;
create unique index portal_one_favorite_per_doctor on public.portal_entries(owner_id,(data->>'favoriteDoctorId'))
 where kind='preference' and nullif(data->>'favoriteDoctorId','') is not null;

create or replace function public.portal_update_profile(profile_data jsonb) returns void language plpgsql security definer set search_path='' as $$
declare birth text;
begin
 if auth.uid() is null then raise exception 'Authentication required';end if;
 if jsonb_typeof(profile_data) is distinct from 'object' then raise exception 'Invalid profile data';end if;
 if profile_data?'displayName' and (jsonb_typeof(profile_data->'displayName') is distinct from 'string' or coalesce(length(btrim(profile_data->>'displayName')),0) not between 1 and 120) then raise exception 'Invalid display name';end if;
 if profile_data?'phone' and jsonb_typeof(profile_data->'phone') is distinct from 'string' then raise exception 'Invalid phone';end if;
 if profile_data?'metadata' then
  if jsonb_typeof(profile_data->'metadata') is distinct from 'object' then raise exception 'Invalid profile metadata';end if;
  if (profile_data->'metadata')?'birthDate' then
   if jsonb_typeof(profile_data->'metadata'->'birthDate') is distinct from 'string' then raise exception 'Invalid birth date';end if;
   birth=profile_data->'metadata'->>'birthDate';
   if birth<>'' and (birth!~'^\d{4}-\d{2}-\d{2}$' or birth::date>timezone('Asia/Ho_Chi_Minh',now())::date or birth::date<date '0001-01-01') then raise exception 'Invalid birth date';end if;
  end if;
 end if;
 update public.portal_profiles p set
  display_name=case when profile_data?'displayName' then btrim(profile_data->>'displayName') else p.display_name end,
  phone=case when profile_data?'phone' then profile_data->>'phone' else p.phone end,
  metadata=case when profile_data?'metadata' then p.metadata||(profile_data->'metadata') else p.metadata end
 where p.id=auth.uid();
 if not found then raise exception 'Profile not found';end if;
end $$;

create function public.portal_validate_patient_entry() returns trigger language plpgsql security definer set search_path='' as $$
declare field text;expiry text;stock text;
begin
 if NEW.kind='medicine' then
  foreach field in array array['name','patientName','quantity','instruction'] loop
   if jsonb_typeof(NEW.data->field) is distinct from 'string' or coalesce(length(btrim(NEW.data->>field)),0)=0 then raise exception 'Medicine field % is required',field;end if;
  end loop;
  if coalesce(NEW.data->>'time','')!~'^([01][0-9]|2[0-3]):[0-5][0-9]$' then raise exception 'Invalid medicine reminder time';end if;
  stock=coalesce(nullif(NEW.data->>'stock',''),'0');
  -- Matches the whole-unit number input used by the medicine form.
  if stock!~'^[0-9]+$' then raise exception 'Medicine stock must be a nonnegative whole number';end if;
  expiry=coalesce(NEW.data->>'expiry','');
  if expiry<>'' and (expiry!~'^\d{4}-\d{2}-\d{2}$' or expiry::date<date '0001-01-01') then raise exception 'Invalid medicine expiry date';end if;
  NEW.data=NEW.data||jsonb_build_object('stock',stock::numeric);
 end if;
 if NEW.kind='preference' and NEW.data?'favoriteDoctorId' then
  if jsonb_typeof(NEW.data->'favoriteDoctorId') is distinct from 'string' or not exists(select 1 from public.portal_catalog where id=NEW.data->>'favoriteDoctorId' and kind='doctor') or jsonb_typeof(NEW.data->'saved') is distinct from 'boolean' then raise exception 'Invalid favorite preference';end if;
 end if;
 return NEW;
end $$;
revoke all on function public.portal_validate_patient_entry() from public,anon,authenticated;
create trigger portal_patient_entry_validation before insert or update on public.portal_entries
 for each row execute function public.portal_validate_patient_entry();
commit;
