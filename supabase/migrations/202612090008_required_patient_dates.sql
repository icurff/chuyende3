begin;
-- Reject invalid legacy dates instead of inventing dates or deleting history.
create function public.portal_valid_patient_day(value jsonb) returns boolean language plpgsql stable set search_path='' as $$
declare day_text text;parsed date;
begin
 if jsonb_typeof(value) is distinct from 'string' then return false;end if;
 day_text=value #>> '{}';
 if day_text!~'^\d{4}-\d{2}-\d{2}$' then return false;end if;
 begin
  parsed=day_text::date;
 exception when invalid_datetime_format or datetime_field_overflow then
  return false;
 end;
 return parsed>=date '0001-01-01' and parsed<=timezone('Asia/Ho_Chi_Minh',now())::date
  and to_char(parsed,'YYYY-MM-DD')=day_text;
end $$;
revoke all on function public.portal_valid_patient_day(jsonb) from public,anon,authenticated;

do $$
begin
 if exists(select 1 from public.portal_entries where kind='family' and not public.portal_valid_patient_day(data->'birthDate')) then
  raise exception 'Existing family birth dates require review; no changes applied';
 end if;
 if exists(select 1 from public.portal_entries where kind='dose' and not public.portal_valid_patient_day(data->'date')) then
  raise exception 'Existing dose dates require review; no changes applied';
 end if;
end $$;

create function public.portal_validate_entry_dates() returns trigger language plpgsql security definer set search_path='' as $$
begin
 if NEW.kind='family' and not public.portal_valid_patient_day(NEW.data->'birthDate') then
  raise exception 'A valid family birth date in YYYY-MM-DD is required and cannot be in the future';
 end if;
 if NEW.kind='dose' and not public.portal_valid_patient_day(NEW.data->'date') then
  raise exception 'A valid dose date in YYYY-MM-DD is required and cannot be in the future';
 end if;
 return NEW;
end $$;
revoke all on function public.portal_validate_entry_dates() from public,anon,authenticated;
create trigger portal_entry_date_validation before insert or update on public.portal_entries
 for each row execute function public.portal_validate_entry_dates();
commit;
