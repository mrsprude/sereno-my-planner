-- Planner Digital: cole este script no Supabase em SQL Editor > New query > Run
create table if not exists public.planner_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.planner_data enable row level security;

grant select, insert, update, delete on public.planner_data to authenticated;

create policy "ler os proprios dados" on public.planner_data
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "criar os proprios dados" on public.planner_data
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "atualizar os proprios dados" on public.planner_data
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "apagar os proprios dados" on public.planner_data
  for delete to authenticated using ((select auth.uid()) = user_id);
