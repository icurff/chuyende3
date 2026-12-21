-- Read-only handoff for a trusted operator on the SELECTED project.
-- No migration apply/repair, seed, reset, DELETE or configuration changes.
begin read only;
select current_database() as database_name, now() as observed_at;
with expected(version) as (values
 ('202612040001'),('202612040002'),('202612040003'),('202612040004'),
 ('202612040005'),('202612090006'),('202612090007'),('202612090008'),('20261220092556'))
select e.version, (m.version is not null) as recorded_in_ledger
from expected e left join supabase_migrations.schema_migrations m
 on m.version=e.version order by e.version;
-- Ledger presence does not prove unchanged definitions or that this is the selected project.
select c.relname as table_name,c.relrowsecurity as rls_enabled
from pg_class c join pg_namespace n on n.oid=c.relnamespace
where n.nspname='public' and c.relname in
 ('portal_profiles','portal_catalog','portal_requests','portal_operations','portal_entries')
order by c.relname;
select tablename,policyname,cmd,roles from pg_policies
where schemaname='public' and tablename like 'portal_%'
order by tablename,policyname;
select p.proname,pg_get_function_identity_arguments(p.oid) as arguments
from pg_proc p join pg_namespace n on n.oid=p.pronamespace
where n.nspname in ('public','portal_private') and p.proname like 'portal_%' order by p.proname,arguments;
select id,public,file_size_limit,allowed_mime_types
from storage.buckets where id='medical-documents';
select pubname,schemaname,tablename from pg_publication_tables
where pubname='supabase_realtime' and schemaname='public' order by tablename;
rollback;
