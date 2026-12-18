-- ============================================================================
-- Vinod Rukshan Portfolio — Production Supabase Schema (Postgres + Storage + RLS)
-- Non-destructive migration: safe to run on an existing Supabase project.
-- ============================================================================

-- 0. Authorized Admin Users Whitelist
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

grant usage on schema public to anon, authenticated;
grant select on public.admin_users to authenticated;

-- Authenticated users may only check their own admin membership row
drop policy if exists "Admin read own membership" on public.admin_users;
create policy "Admin read own membership"
  on public.admin_users
  for select
  to authenticated
  using (user_id = auth.uid());

-- Helper function used across all admin RLS policies
create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = auth.uid()
  );
$$;

grant execute on function public.is_admin() to authenticated;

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

-- Only authorized admin users (in public.admin_users) can insert, update, or delete
drop policy if exists "Authenticated write portfolio_state" on public.portfolio_state;
drop policy if exists "Admin write portfolio_state" on public.portfolio_state;
create policy "Admin write portfolio_state"
  on public.portfolio_state
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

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

-- Only authorized admin users can read or delete messages
drop policy if exists "Authenticated read contact_messages" on public.contact_messages;
drop policy if exists "Admin read contact_messages" on public.contact_messages;
create policy "Admin read contact_messages"
  on public.contact_messages
  for select
  to authenticated
  using (public.is_admin());

drop policy if exists "Authenticated delete contact_messages" on public.contact_messages;
drop policy if exists "Admin delete contact_messages" on public.contact_messages;
create policy "Admin delete contact_messages"
  on public.contact_messages
  for delete
  to authenticated
  using (public.is_admin());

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

-- Only authorized admin users can upload, update, and delete assets
drop policy if exists "Authenticated upload portfolio-media" on storage.objects;
drop policy if exists "Admin upload portfolio-media" on storage.objects;
create policy "Admin upload portfolio-media"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'portfolio-media' and public.is_admin());

drop policy if exists "Authenticated update portfolio-media" on storage.objects;
drop policy if exists "Admin update portfolio-media" on storage.objects;
create policy "Admin update portfolio-media"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'portfolio-media' and public.is_admin());

drop policy if exists "Authenticated delete portfolio-media" on storage.objects;
drop policy if exists "Admin delete portfolio-media" on storage.objects;
create policy "Admin delete portfolio-media"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'portfolio-media' and public.is_admin());

-- ============================================================================
-- ONE-TIME MANUAL STEP:
-- After creating your admin user in Supabase Dashboard -> Authentication -> Users,
-- run the following query (with your real admin email) in SQL Editor:
--
-- insert into public.admin_users (user_id, email)
-- select id, email from auth.users where email = 'your-admin-email@example.com'
-- on conflict (user_id) do nothing;
-- ============================================================================
