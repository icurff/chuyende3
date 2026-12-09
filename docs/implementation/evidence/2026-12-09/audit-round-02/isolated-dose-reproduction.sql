-- Reproduction for the isolated test-database.mjs fixture database only.
-- Requires all seven migrations, seed.sql and the local QA auth user below.
-- No production user or hosted database is used by the recorded probe.
begin;
set local role authenticated;
select set_config('request.jwt.claim.sub','10000000-0000-0000-0000-000000000001',true);
select public.portal_save_entry('{"id":"90000000-0000-0000-0000-000000000001","kind":"medicine","revision":0,"data":{"name":"QA isolated date probe","patientName":"QA synthetic","quantity":"Synthetic only, not a dose","instruction":"Software test only","time":"08:00","stock":1}}'::jsonb);
-- Expected: reject required date. Observed in isolated PGlite: accepted.
select public.portal_save_entry('{"id":"90000000-0000-0000-0000-000000000002","kind":"dose","revision":0,"data":{"medicineId":"90000000-0000-0000-0000-000000000001","taken":true}}'::jsonb);
-- Expected: reject non-ISO date. Observed in isolated PGlite: accepted.
select public.portal_save_entry('{"id":"90000000-0000-0000-0000-000000000003","kind":"dose","revision":0,"data":{"medicineId":"90000000-0000-0000-0000-000000000001","date":"2026-12-4","taken":true}}'::jsonb);
rollback;
