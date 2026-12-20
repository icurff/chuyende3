begin;
-- Fail before changing constraints if existing records require manual reconciliation.
do $$
begin
 if exists(select 1 from public.portal_entries where kind='family' and data->>'relation'='Bản thân' group by owner_id having count(*)>1) then
  raise exception 'Duplicate self profiles exist; review IDs and reconcile before applying this migration';
 end if;
end $$;
create unique index portal_one_self_profile on public.portal_entries(owner_id)
 where kind='family' and data->>'relation'='Bản thân';

create function public.portal_entry_integrity() returns trigger language plpgsql security definer set search_path='' as $$
declare medicine public.portal_entries;
begin
 if TG_OP='DELETE' then
  if OLD.kind='medicine' and exists(select 1 from public.portal_entries d where d.kind='dose' and d.owner_id=OLD.owner_id and d.data->>'medicineId'=OLD.id::text) then
   raise exception 'Cannot delete medicine with dose history';
  end if;
  return OLD;
 end if;
 if NEW.kind='dose' then
  if TG_OP='UPDATE' and (NEW.owner_id is distinct from OLD.owner_id or NEW.data->>'medicineId' is distinct from OLD.data->>'medicineId' or NEW.data->>'date' is distinct from OLD.data->>'date') then
   raise exception 'Cannot reassign dose history';
  end if;
  -- Serialize creation of history against deletion of its parent medicine.
  select * into medicine from public.portal_entries where id::text=NEW.data->>'medicineId' and kind='medicine' and owner_id=NEW.owner_id for update;
  if not found then raise exception 'Medicine not found';end if;
 end if;
 return NEW;
end $$;
revoke all on function public.portal_entry_integrity() from public,anon,authenticated;
create trigger portal_entry_integrity_guard before insert or update or delete on public.portal_entries
 for each row execute function public.portal_entry_integrity();

create or replace function public.portal_available(doctor text,day text,slot text) returns boolean language plpgsql stable security definer set search_path='' as $$
declare d jsonb;workdays text;blocked text;local_now timestamp=timezone('Asia/Ho_Chi_Minh',now());
begin
 if doctor is null or day is null or slot is null or not(slot=any(public.portal_slots())) then return false;end if;
 if day !~ '^\d{4}-\d{2}-\d{2}$' or day::date<local_now::date then return false;end if;
 if day::date=local_now::date and slot::time<=local_now::time then return false;end if;
 select data into d from public.portal_catalog where id=doctor and kind='doctor';
 if d is null or not coalesce((d->>'active')::boolean,true) then return false;end if;
 if not exists(select 1 from public.portal_catalog f where f.id=d->>'facilityId' and f.kind='facility' and coalesce((f.data->>'active')::boolean,true)) then return false;end if;
 workdays=coalesce(nullif(d->>'workingDays',''),'1,2,3,4,5,6');blocked=coalesce(d->>'blockedTimes','');
 if not(extract(dow from day::date)::integer::text=any(string_to_array(workdays,','))) or slot=any(string_to_array(blocked,',')) then return false;end if;
 return not exists(select 1 from public.portal_requests where doctor_id=doctor and appointment_date=day and confirmed_time=slot and status='confirmed');
end $$;
commit;
