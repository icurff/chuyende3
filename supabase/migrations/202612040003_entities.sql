begin;
create function public.portal_save_catalog(item jsonb) returns void language plpgsql security definer set search_path='' as $$
declare old public.portal_catalog;payload jsonb=item->'data';key text=item->>'id';kind_name text=item->>'kind';token text;
begin
 if public.portal_role()<>'admin' then raise exception 'Administrator authorization required';end if;
 if coalesce(length(btrim(payload->>'name')),0) not between 1 and 120 or kind_name not in ('doctor','service','facility') then raise exception 'Invalid catalog data';end if;
 if kind_name='doctor' then
  if not exists(select 1 from public.portal_catalog where id=payload->>'facilityId' and kind='facility') then raise exception 'Facility not found';end if;
  if coalesce((payload->>'fee')::numeric,-1)<0 then raise exception 'Invalid consultation fee';end if;
  if nullif(payload->>'userId','') is not null and not exists(select 1 from public.portal_profiles where id::text=payload->>'userId' and role='doctor') then raise exception 'Doctor account is not authorized';end if;
  if coalesce(nullif(payload->>'workingDays',''),'1,2,3,4,5,6') !~ '^[0-6](,[0-6])*$' then raise exception 'Invalid working days';end if;
  foreach token in array string_to_array(coalesce(payload->>'blockedTimes',''),',') loop
   if token<>'' and not(token=any(public.portal_slots())) then raise exception 'Invalid blocked slot';end if;
  end loop;
 end if;
 if kind_name='service' and (coalesce((payload->>'price')::numeric,-1)<0 or coalesce((payload->>'duration')::numeric,0)<=0) then raise exception 'Invalid service fee or duration';end if;
 select * into old from public.portal_catalog where id=key for update;
 if found then
  if old.kind<>kind_name or old.revision is distinct from (item->>'revision')::integer then raise exception 'Catalog revision conflict';end if;
  update public.portal_catalog set data=payload,revision=revision+1 where id=key;
 else
  if coalesce((item->>'revision')::integer,0)<>0 then raise exception 'Catalog revision conflict';end if;
  insert into public.portal_catalog(id,kind,revision,data) values(key,kind_name,1,payload);
 end if;
end $$;
create function public.portal_save_entry(entity jsonb) returns jsonb language plpgsql security definer set search_path='' as $$
declare actor uuid=auth.uid();role_name text=public.portal_role();old public.portal_entries;result public.portal_entries;
 entry_key uuid=(entity->>'id')::uuid;kind_name text=entity->>'kind';payload jsonb=entity->'data';owner uuid=actor;peer uuid=nullif(entity->>'peerId','')::uuid;
 r public.portal_requests;queue_no integer;req text=payload->>'requestId';expected integer=(entity->>'revision')::integer;value text;
begin
 if actor is null then raise exception 'Authentication required';end if;
 if jsonb_typeof(payload) is distinct from 'object' or kind_name not in ('family','record','lab','medicine','dose','message','review','checkin','preference','payment') then raise exception 'Invalid entity';end if;
 select * into old from public.portal_entries where id=entry_key for update;
 if found then
  if old.kind<>kind_name or old.revision is distinct from expected then raise exception 'Entity revision conflict';end if;
  owner=old.owner_id;peer=old.peer_id;
 else if expected is distinct from 0 then raise exception 'Entity revision conflict';end if;
 end if;
 if kind_name in ('record','lab','checkin','payment') then
  select * into r from public.portal_requests where id=req for update;
  if not found then raise exception 'Appointment not found';end if;
  if old.id is not null and old.data->>'requestId' is distinct from req then raise exception 'Cannot reassign an existing clinical or queue entry';end if;
 end if;
 case kind_name
 when 'family' then
  if owner<>actor or role_name<>'patient' or coalesce(length(btrim(payload->>'name')),0) not between 1 and 120 then raise exception 'Invalid family member or owner';end if;
  if (payload->>'birthDate')::date>timezone('Asia/Ho_Chi_Minh',now())::date then raise exception 'Invalid birth date';end if;
 when 'medicine' then
  if owner<>actor or role_name<>'patient' or coalesce(length(btrim(payload->>'name')),0)=0 or coalesce(length(btrim(payload->>'instruction')),0)=0 then raise exception 'Invalid medicine entry';end if;
  if coalesce((payload->>'stock')::numeric,0)<0 then raise exception 'Invalid quantity';end if;
 when 'dose' then
  if owner<>actor or role_name<>'patient' or not exists(select 1 from public.portal_entries m where m.id::text=payload->>'medicineId' and m.kind='medicine' and m.owner_id=actor) then raise exception 'Medicine not found';end if;
  if (payload->>'date')::date>timezone('Asia/Ho_Chi_Minh',now())::date or jsonb_typeof(payload->'taken') is distinct from 'boolean' then raise exception 'Invalid dose date or status';end if;
 when 'preference' then
  if owner<>actor then raise exception 'Preference not authorized';end if;
 when 'message' then
  if old.id is not null then raise exception 'Sent messages cannot be overwritten';end if;
  if peer is null or peer=actor or coalesce(length(btrim(payload->>'body')),0) not between 1 and 4000 then raise exception 'Invalid message';end if;
  if not exists(select 1 from jsonb_array_elements(public.portal_contacts()) c where c->>'id'=peer::text) then raise exception 'Recipient not authorized';end if;
  payload=payload||jsonb_build_object('senderName',(select display_name from public.portal_profiles where id=actor),'peerName',(select display_name from public.portal_profiles where id=peer));
 when 'review' then
  if role_name='admin' and old.id is not null then
   payload=old.data||jsonb_build_object('approved',coalesce((payload->>'approved')::boolean,false));
  else
   if owner<>actor or role_name<>'patient' or coalesce((payload->>'rating')::integer,0) not between 1 and 5 or coalesce(length(btrim(payload->>'body')),0) not between 1 and 4000 then raise exception 'Invalid review';end if;
   if not exists(select 1 from public.portal_requests q join public.portal_entries e on e.kind='record' and e.data->>'requestId'=q.id where q.owner_id=actor and q.doctor_id=payload->>'doctorId') then raise exception 'A completed consultation is required before reviewing';end if;
   payload=payload||jsonb_build_object('approved',false,'authorName',(select display_name from public.portal_profiles where id=actor));
  end if;
 when 'checkin' then
  if role_name not in ('admin','reception','doctor') or (role_name='doctor' and not exists(select 1 from public.portal_catalog d where d.id=r.doctor_id and d.data->>'userId'=actor::text)) then raise exception 'Reception authorization required';end if;
  if r.status<>'confirmed' or r.appointment_date::date<>timezone('Asia/Ho_Chi_Minh',now())::date then raise exception 'Only confirmed appointments can check in on their appointment date';end if;
  owner=r.owner_id;
  if old.id is null then
   perform pg_advisory_xact_lock(hashtextextended('queue:'||r.appointment_date,0));
   if exists(select 1 from public.portal_entries where kind='checkin' and data->>'requestId'=req) then raise exception 'Appointment already checked in';end if;
   select coalesce(max((data->>'queueNumber')::integer),0)+1 into queue_no from public.portal_entries where kind='checkin' and data->>'date'=r.appointment_date;
   payload=jsonb_build_object('requestId',r.id,'patientName',r.data->>'patientName','patientProfileId',r.data->>'patientProfileId','doctorId',r.doctor_id,'date',r.appointment_date,'queueNumber',queue_no,'status','waiting');
  else
   if old.data->>'status'<>'waiting' or payload->>'status'<>'examining' then raise exception 'Invalid queue transition';end if;
   payload=old.data||jsonb_build_object('status','examining');
  end if;
 when 'record' then
  if role_name not in ('admin','doctor') or not public.portal_can_read_request(r.id) or r.status<>'confirmed' then raise exception 'Assigned doctor authorization required';end if;
  if not exists(select 1 from public.portal_entries q where q.kind='checkin' and q.data->>'requestId'=r.id and q.data->>'status' in ('examining','completed')) then raise exception 'Check-in and examination must start before saving a clinical record';end if;
  foreach value in array array['title','complaint','assessment','plan'] loop
   if coalesce(length(btrim(payload->>value)),0)=0 then raise exception 'Clinical record field % is required',value;end if;
  end loop;
  owner=r.owner_id;payload=payload||jsonb_build_object('requestId',r.id,'patientName',r.data->>'patientName','patientProfileId',r.data->>'patientProfileId','doctorId',r.doctor_id,'doctorName',(select data->>'name' from public.portal_catalog where id=r.doctor_id),'date',r.appointment_date,'status','completed');
  update public.portal_entries set data=data||'{"status":"completed"}'::jsonb,revision=revision+1 where kind='checkin' and data->>'requestId'=r.id and data->>'status'<>'completed';
 when 'lab' then
  if role_name not in ('admin','doctor') or not public.portal_can_read_request(r.id) or r.status<>'confirmed' then raise exception 'Assigned doctor authorization required';end if;
  if coalesce(length(btrim(payload->>'title')),0)=0 then raise exception 'Result title required';end if;
  owner=r.owner_id;
  if coalesce(payload->>'fileData','')<>'' then raise exception 'Do not store file contents in database JSON';end if;
  if coalesce(payload->>'filePath','')<>'' and split_part(payload->>'filePath','/',1)<>actor::text and coalesce(old.data->>'filePath','') is distinct from payload->>'filePath' then raise exception 'File ownership mismatch';end if;
  payload=payload||jsonb_build_object('patientName',r.data->>'patientName','date',r.appointment_date,'status','available');
 when 'payment' then
  if actor<>r.owner_id or role_name<>'patient' or r.status='cancelled' then raise exception 'Payment preference not authorized';end if;
  owner=actor;payload=jsonb_build_object('requestId',r.id,'method','at_clinic','status','unpaid');
 else raise exception 'Unsupported entity';
 end case;
 if old.id is null then
  insert into public.portal_entries(id,kind,owner_id,peer_id,revision,data) values(entry_key,kind_name,owner,peer,1,payload) returning * into result;
 else
  update public.portal_entries set data=payload,revision=revision+1 where id=entry_key returning * into result;
 end if;
 return jsonb_build_object('id',result.id,'kind',result.kind,'ownerId',result.owner_id,'peerId',result.peer_id,'revision',result.revision,'data',result.data,'createdAt',result.created_at);
exception when unique_violation then raise exception 'A matching entry already exists; reload the latest data.';
end $$;
create function public.portal_delete_entry(entry_id uuid,expected_revision integer) returns void language plpgsql security definer set search_path='' as $$
declare item public.portal_entries;
begin
 select * into item from public.portal_entries where id=entry_id for update;
 if not found or item.owner_id<>auth.uid() or item.kind not in ('family','medicine') then raise exception 'Delete not authorized';end if;
 if item.revision<>expected_revision then raise exception 'Entity revision conflict';end if;
 delete from public.portal_entries where id=entry_id;
end $$;
revoke all on function public.portal_save_catalog(jsonb),public.portal_save_entry(jsonb),public.portal_delete_entry(uuid,integer) from public,anon;
grant execute on function public.portal_save_catalog(jsonb),public.portal_save_entry(jsonb),public.portal_delete_entry(uuid,integer) to authenticated;
commit;
