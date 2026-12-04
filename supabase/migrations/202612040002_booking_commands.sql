begin;
create function public.portal_slots() returns text[] language sql immutable set search_path='' as $$
 select array['08:00','08:30','09:00','09:30','10:00','10:30','13:30','14:00','14:30','15:00','15:30','16:00']::text[]
$$;
create function public.portal_available(doctor text,day text,slot text) returns boolean language plpgsql stable security definer set search_path='' as $$
declare d jsonb; workdays text;blocked text;
begin
 if doctor is null or day is null or slot is null or not(slot=any(public.portal_slots())) then return false;end if;
 if day !~ '^\d{4}-\d{2}-\d{2}$' or day::date<timezone('Asia/Ho_Chi_Minh',now())::date then return false;end if;
 select data into d from public.portal_catalog where id=doctor and kind='doctor';
 if d is null or not coalesce((d->>'active')::boolean,true) then return false;end if;
 workdays=coalesce(nullif(d->>'workingDays',''),'1,2,3,4,5,6');
 blocked=coalesce(d->>'blockedTimes','');
 if not(extract(dow from day::date)::integer::text=any(string_to_array(workdays,','))) or slot=any(string_to_array(blocked,',')) then return false;end if;
 return not exists(select 1 from public.portal_requests where doctor_id=doctor and appointment_date=day and confirmed_time=slot and status='confirmed');
end $$;
create function public.portal_command(command jsonb) returns jsonb language plpgsql security definer set search_path='' as $$
declare actor uuid=auth.uid();role_name text=public.portal_role();action text=command->>'type';op text=command->>'operationId';
 existing public.portal_operations;row_data public.portal_requests;payload jsonb;input jsonb;ev jsonb;proposal jsonb;
 previous text;next_status text;rid text;slot text;revision integer;event_role text;detail text;signature text;now_text text=public.portal_timestamp();
begin
 if actor is null then raise exception 'Authentication required';end if;
 if coalesce(length(op),0) not between 1 and 120 then raise exception 'Invalid operation key';end if;
 perform pg_advisory_xact_lock(hashtextextended(actor::text||':'||op,0));
 select * into existing from public.portal_operations where actor_id=actor and operation_id=op;
 if found then
  if existing.command<>command then raise exception 'Idempotency key reused with different content';end if;
  select data into payload from public.portal_requests where id=existing.request_id;return payload;
 end if;
 event_role=case when role_name='patient' then 'patient' else 'staff' end;
 if action='create' then
  if role_name<>'patient' then raise exception 'Only patients can create booking requests';end if;
  input=command->'input';
  if jsonb_typeof(input)<>'object' or coalesce(length(command->>'submissionId'),0) not between 1 and 120 then raise exception 'Invalid booking input';end if;
  input=input||jsonb_build_object('contactName',btrim(input->>'contactName'),'patientName',btrim(input->>'patientName'),'phone',btrim(input->>'phone'),'note',btrim(coalesce(input->>'note','')));
  if coalesce(length(input->>'contactName'),0) not between 1 and 120 or coalesce(length(input->>'patientName'),0) not between 1 and 120 or coalesce(length(input->>'phone'),0) not between 1 and 40 then raise exception 'Missing or invalid patient/contact data';end if;
  if nullif(input->>'patientProfileId','') is not null and not exists(select 1 from public.portal_entries f where f.id::text=input->>'patientProfileId' and f.kind='family' and f.owner_id=actor) then raise exception 'Family profile not authorized';end if;
  perform pg_advisory_xact_lock(hashtextextended(actor::text||':submission:'||(command->>'submissionId'),0));
  select * into row_data from public.portal_requests where owner_id=actor and submission_id=command->>'submissionId';
  if found then
   if (row_data.data->>'submissionSignature')::jsonb<>input then raise exception 'Submission key reused with different content';end if;
   insert into public.portal_operations values(actor,op,command,row_data.id);return row_data.data;
  end if;
  if not public.portal_available(input->>'doctorId',input->>'date',input->>'requestedTime') then raise exception 'The selected slot is unavailable';end if;
  rid='YC-'||upper(substr(replace(gen_random_uuid()::text,'-',''),1,12));revision=1;next_status='pending';
  payload=input||jsonb_build_object('id',rid,'ownerId',actor::text,'submissionId',command->>'submissionId','submissionSignature',input::text,'revision',revision,'status',next_status,'createdAt',now_text,'events','[]'::jsonb);
  previous=null;detail='Đã gửi yêu cầu đặt lịch; chờ lễ tân xác nhận.';
 else
  rid=command->>'id';select * into row_data from public.portal_requests where id=rid for update;
  if not found or not public.portal_can_read_request(rid) then raise exception 'Request not found or not authorized';end if;
  if row_data.revision<>(command->>'revision')::integer or command->>'revision' is null then raise exception 'Stale revision; reload before retrying';end if;
  payload=row_data.data;previous=row_data.status;next_status=previous;revision=row_data.revision+1;proposal=payload->'proposal';
  case action
  when 'confirm' then
   if role_name not in ('reception','admin') then raise exception 'Staff authorization required';end if;
   if previous not in ('pending','reschedule_declined','reschedule_accepted') then raise exception 'Invalid confirmation state';end if;
   slot=case when previous='reschedule_accepted' then proposal->>'time' else payload->>'requestedTime' end;
   if not public.portal_available(row_data.doctor_id,row_data.appointment_date,slot) then raise exception 'Slot is no longer available; propose another time';end if;
   next_status='confirmed';payload=payload||jsonb_build_object('confirmedTime',slot);detail='Lễ tân đã xác nhận lịch khám lúc '||slot;
  when 'propose' then
   if role_name not in ('reception','admin') then raise exception 'Staff authorization required';end if;
   if previous not in ('pending','reschedule_declined') and not(previous='reschedule_accepted' and not public.portal_available(row_data.doctor_id,row_data.appointment_date,proposal->>'time')) then raise exception 'Cannot replace the current proposal';end if;
   slot=command->>'time';
   if slot=(case when previous='reschedule_accepted' then proposal->>'time' else payload->>'requestedTime' end) or coalesce(length(btrim(command->>'reason')),0)=0 or not public.portal_available(row_data.doctor_id,row_data.appointment_date,slot) then raise exception 'Invalid alternative slot or reason';end if;
   proposal=jsonb_build_object('id',gen_random_uuid()::text,'time',slot,'reason',btrim(command->>'reason'));payload=payload||jsonb_build_object('proposal',proposal);
   next_status='reschedule';detail='Đề nghị giờ khám mới: '||slot||' - '||(proposal->>'reason');
  when 'respond' then
   if row_data.owner_id<>actor or role_name<>'patient' then raise exception 'Only the booking owner can respond';end if;
   if previous<>'reschedule' or proposal->>'id' is distinct from command->>'proposalId' or jsonb_typeof(command->'accept') is distinct from 'boolean' then raise exception 'Invalid or expired proposal response';end if;
   next_status=case when (command->>'accept')::boolean then 'reschedule_accepted' else 'reschedule_declined' end;
   detail=case when next_status='reschedule_accepted' then 'Người đặt đồng ý giờ mới; chờ lễ tân xác nhận.' else 'Người đặt từ chối giờ mới; giữ giờ mong muốn ban đầu.' end;
  when 'cancel' then
   if role_name not in ('reception','admin') and (row_data.owner_id<>actor or role_name<>'patient') then raise exception 'Cancellation not authorized';end if;
   if previous='cancelled' or coalesce(length(btrim(command->>'reason')),0)=0 then raise exception 'Invalid cancellation';end if;
   if row_data.appointment_date::date<timezone('Asia/Ho_Chi_Minh',now())::date or exists(select 1 from public.portal_entries e where e.kind in ('checkin','record') and e.data->>'requestId'=rid) then raise exception 'Cannot cancel a past, checked-in, or completed appointment';end if;
   next_status='cancelled';payload=payload-'confirmedTime';detail='Đã hủy yêu cầu: '||btrim(command->>'reason');
  else raise exception 'Unknown booking command';
  end case;
 end if;
 ev=jsonb_build_object('eventId',gen_random_uuid()::text,'operationId',op,'signature',command::text,'seq',revision,'role',event_role,'action',action,'before',previous,'after',next_status,'at',now_text,'source','app','detail',detail);
 if action in ('propose','respond') then ev=ev||jsonb_build_object('proposalId',proposal->>'id','time',proposal->>'time','reason',proposal->>'reason');end if;
 if action='confirm' then ev=ev||jsonb_build_object('time',slot);end if;
 payload=payload||jsonb_build_object('status',next_status,'revision',revision,'events',(payload->'events')||jsonb_build_array(ev));
 if action='create' then insert into public.portal_requests(id,owner_id,data) values(rid,actor,payload);
 else update public.portal_requests set data=payload where id=rid;end if;
 insert into public.portal_operations values(actor,op,command,rid);
 return payload;
exception when unique_violation then raise exception 'Slot or operation conflict. Reload the latest data.';
end $$;
revoke all on function public.portal_command(jsonb),public.portal_available(text,text,text) from public,anon;
grant execute on function public.portal_command(jsonb) to authenticated;
commit;
