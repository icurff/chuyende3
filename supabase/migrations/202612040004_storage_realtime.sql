begin;
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('medical-documents','medical-documents',false,2097152,array['application/pdf','image/png','image/jpeg'])
on conflict(id) do nothing;
create policy portal_documents_upload on storage.objects for insert to authenticated
with check(bucket_id='medical-documents' and (storage.foldername(name))[1]=auth.uid()::text and public.portal_role() in ('doctor','admin'));
create policy portal_documents_read on storage.objects for select to authenticated
using(bucket_id='medical-documents' and (
 (storage.foldername(name))[1]=auth.uid()::text
 or exists(select 1 from public.portal_entries e where e.kind='lab' and e.data->>'filePath'=name and public.portal_entry_visible(e))
));
create policy portal_documents_remove_orphan on storage.objects for delete to authenticated
using(bucket_id='medical-documents' and (storage.foldername(name))[1]=auth.uid()::text
 and not exists(select 1 from public.portal_entries e where e.kind='lab' and e.data->>'filePath'=name));
do $$
declare table_name text;
begin
 if exists(select 1 from pg_publication where pubname='supabase_realtime') then
  foreach table_name in array array['portal_profiles','portal_catalog','portal_requests','portal_entries'] loop
   if not exists(select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename=table_name) then
    execute format('alter publication supabase_realtime add table public.%I',table_name);
   end if;
  end loop;
 end if;
end $$;
commit;
