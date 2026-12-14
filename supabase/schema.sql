-- LuxyGirls Archive / Supabase schema
-- Run this whole file in Supabase Dashboard > SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  role text not null default 'editor' check (role in ('owner','admin','editor')),
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from public.admin_users au
    where au.user_id = auth.uid() and au.role in ('owner','admin','editor')
  );
$$;

create or replace function public.can_manage_admins()
returns boolean language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from public.admin_users au
    where au.user_id = auth.uid() and au.role in ('owner','admin')
  );
$$;

create or replace function public.is_owner()
returns boolean language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from public.admin_users au
    where au.user_id = auth.uid() and au.role = 'owner'
  );
$$;

create table if not exists public.members (
  id text primary key,
  handle text unique not null,
  display text not null,
  status text default '現役',
  image text,
  birthday text,
  height text,
  role text,
  join_date text,
  group_name text,
  bio text,
  socials jsonb not null default '{}'::jsonb,
  role_ids jsonb not null default '[]'::jsonb,
  group_ids jsonb not null default '[]'::jsonb,
  profile_status text,
  source_ids jsonb not null default '[]'::jsonb,
  legacy_data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.experiences (
  id text primary key,
  member_id text not null references public.members(handle) on delete cascade,
  category text not null check (category in ('personal','group','note')),
  date text,
  description text not null,
  source_ids jsonb not null default '[]'::jsonb,
  legacy_data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.works (
  id text primary key,
  title text not null,
  member_ids jsonb not null default '[]'::jsonb,
  type text,
  date text,
  artist text,
  album text,
  label text,
  credit_status text,
  sources jsonb not null default '[]'::jsonb,
  legacy_data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.sources (
  id text primary key,
  title text,
  url text,
  source_type text,
  publisher text,
  published_at text,
  notes text,
  legacy_data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.groups (
  id text primary key,
  name text not null,
  description text,
  start_date text,
  end_date text,
  member_ids jsonb not null default '[]'::jsonb,
  legacy_data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.events (
  id text primary key,
  title text not null,
  date text,
  location text,
  description text,
  member_ids jsonb not null default '[]'::jsonb,
  source_ids jsonb not null default '[]'::jsonb,
  legacy_data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.media (
  id text primary key,
  title text,
  media_type text,
  date text,
  url text,
  image text,
  description text,
  member_ids jsonb not null default '[]'::jsonb,
  source_ids jsonb not null default '[]'::jsonb,
  event_ids jsonb not null default '[]'::jsonb,
  legacy_data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Keep existing installations compatible with current JSON relationship fields.
alter table public.groups add column if not exists member_ids jsonb not null default '[]'::jsonb;
alter table public.media add column if not exists event_ids jsonb not null default '[]'::jsonb;

create table if not exists public.audit_logs (
  id bigint generated always as identity primary key,
  actor uuid references auth.users(id),
  action text not null,
  table_name text not null,
  record_id text,
  changed_at timestamptz not null default now(),
  details jsonb not null default '{}'::jsonb
);

-- Enable RLS everywhere. Public website data is readable; writes require authenticated admin.
do $$
declare t text;
begin
  foreach t in array array['members','experiences','works','sources','groups','events','media'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists %I on public.%I', t||'_public_read', t);
    execute format('create policy %I on public.%I for select using (true)', t||'_public_read', t);
    execute format('drop policy if exists %I on public.%I', t||'_admin_insert', t);
    execute format('create policy %I on public.%I for insert to authenticated with check (public.is_admin())', t||'_admin_insert', t);
    execute format('drop policy if exists %I on public.%I', t||'_admin_update', t);
    execute format('create policy %I on public.%I for update to authenticated using (public.is_admin()) with check (public.is_admin())', t||'_admin_update', t);
    execute format('drop policy if exists %I on public.%I', t||'_admin_delete', t);
    execute format('create policy %I on public.%I for delete to authenticated using (public.is_admin())', t||'_admin_delete', t);
  end loop;
end $$;

alter table public.admin_users enable row level security;
drop policy if exists admin_users_self_read on public.admin_users;
create policy admin_users_self_read on public.admin_users for select to authenticated using (user_id = auth.uid() or public.can_manage_admins());
drop policy if exists admin_users_manage on public.admin_users;
drop policy if exists admin_users_manage_non_owner on public.admin_users;
create policy admin_users_manage_non_owner on public.admin_users
  for all to authenticated
  using (
    public.can_manage_admins()
    and (public.is_owner() or role <> 'owner')
  )
  with check (
    public.can_manage_admins()
    and (public.is_owner() or role <> 'owner')
  );

alter table public.audit_logs enable row level security;
drop policy if exists audit_logs_admin_read on public.audit_logs;
create policy audit_logs_admin_read on public.audit_logs for select to authenticated using (public.is_admin());
drop policy if exists audit_logs_admin_insert on public.audit_logs;
create policy audit_logs_admin_insert on public.audit_logs for insert to authenticated with check (public.is_admin());

-- First owner: create this user in Authentication > Users, then replace the UUID below
-- and run: insert into public.admin_users(user_id, display_name, role)
-- values ('YOUR-AUTH-USER-UUID', '網站管理員', 'owner');
