-- Moodboard: cole no Supabase em SQL Editor > New query > Run
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('moodboard', 'moodboard', false, 2097152, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

create policy "moodboard ler proprias" on storage.objects
  for select to authenticated
  using (bucket_id = 'moodboard' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "moodboard enviar proprias" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'moodboard' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "moodboard apagar proprias" on storage.objects
  for delete to authenticated
  using (bucket_id = 'moodboard' and (storage.foldername(name))[1] = (select auth.uid())::text);
