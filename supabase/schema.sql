-- ============================================================================
-- Vinod Rukshan Portfolio — Production Supabase Schema (Postgres + Storage + RLS)
-- Run this SQL inside your Supabase Project SQL Editor to enable multi-device
-- administration, authenticated edits, cloud image/CV uploads, and contact inbox.
-- ============================================================================

-- 1. Portfolio Content State (single-document CMS state with version timestamp)
create table if not exists public.portfolio_state (
  id text primary key default 'main',
  data jsonb not null,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id)
);

alter table public.portfolio_state enable row level security;

-- Public visitors can read the published portfolio
drop policy if exists "Public read portfolio_state" on public.portfolio_state;
create policy "Public read portfolio_state"
  on public.portfolio_state
  for select
  to anon, authenticated
  using (true);

-- Only authenticated admin users can insert or update portfolio content
drop policy if exists "Authenticated write portfolio_state" on public.portfolio_state;
create policy "Authenticated write portfolio_state"
  on public.portfolio_state
  for all
  to authenticated
  using (true)
  with check (true);

-- 2. Contact Messages Inbox
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null default '',
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;

-- Public visitors can submit contact messages
drop policy if exists "Public insert contact_messages" on public.contact_messages;
create policy "Public insert contact_messages"
  on public.contact_messages
  for insert
  to anon, authenticated
  with check (true);

-- Only authenticated admin can read or delete messages
drop policy if exists "Authenticated read contact_messages" on public.contact_messages;
create policy "Authenticated read contact_messages"
  on public.contact_messages
  for select
  to authenticated
  using (true);

drop policy if exists "Authenticated delete contact_messages" on public.contact_messages;
create policy "Authenticated delete contact_messages"
  on public.contact_messages
  for delete
  to authenticated
  using (true);

-- 3. Storage Bucket for Profile Photo, Project Screenshots, and CV PDF
insert into storage.buckets (id, name, public)
values ('portfolio-media', 'portfolio-media', true)
on conflict (id) do nothing;

-- Public read access to uploaded portfolio images and CV
drop policy if exists "Public read portfolio-media" on storage.objects;
create policy "Public read portfolio-media"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'portfolio-media');

-- Authenticated upload, update, and delete
drop policy if exists "Authenticated upload portfolio-media" on storage.objects;
create policy "Authenticated upload portfolio-media"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'portfolio-media');

drop policy if exists "Authenticated update portfolio-media" on storage.objects;
create policy "Authenticated update portfolio-media"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'portfolio-media');

drop policy if exists "Authenticated delete portfolio-media" on storage.objects;
create policy "Authenticated delete portfolio-media"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'portfolio-media');
