-- Pathly Phase 4 Consolidated Migration & Row-Level Security (RLS)
-- Safe to re-run. Paste once into your Supabase project's SQL Editor.

-- 1) Practical task submissions with Gemini evaluation
create table if not exists public.task_submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  task_id text not null,
  task_title text not null,
  category text not null,
  submission_text text not null,
  artifact_url text,
  score integer check (score >= 0 and score <= 100),
  feedback text,
  strengths text[] not null default '{}',
  improvements text[] not null default '{}',
  passed boolean not null default false,
  awarded_xp integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_task_submissions_user_created
  on public.task_submissions (user_id, created_at desc);

alter table public.task_submissions enable row level security;

drop policy if exists "Learners can view own submissions" on public.task_submissions;
drop policy if exists "Learners can insert own submissions" on public.task_submissions;
drop policy if exists "Learners can delete own submissions" on public.task_submissions;

create policy "Learners can view own submissions"
  on public.task_submissions for select to authenticated
  using (auth.uid() = user_id);

create policy "Learners can insert own submissions"
  on public.task_submissions for insert to authenticated
  with check (auth.uid() = user_id);

create policy "Learners can delete own submissions"
  on public.task_submissions for delete to authenticated
  using (auth.uid() = user_id);

-- 2) Deduplicated XP ledger (prevents duplicate XP rewards at the database level)
create table if not exists public.xp_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  event_key text not null,
  event_type text not null,
  title text not null,
  xp_amount integer not null check (xp_amount > 0 and xp_amount <= 500),
  created_at timestamptz not null default now(),
  constraint xp_events_unique_user_key unique (user_id, event_key)
);

create index if not exists idx_xp_events_user_created
  on public.xp_events (user_id, created_at desc);

alter table public.xp_events enable row level security;

drop policy if exists "Learners can view own xp events" on public.xp_events;
drop policy if exists "Learners can insert own xp events" on public.xp_events;

create policy "Learners can view own xp events"
  on public.xp_events for select to authenticated
  using (auth.uid() = user_id);

create policy "Learners can insert own xp events"
  on public.xp_events for insert to authenticated
  with check (auth.uid() = user_id);

-- 3) Portfolio entries with owner CRUD & public/private read controls
create table if not exists public.portfolio_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  task_id text,
  submission_id uuid references public.task_submissions (id) on delete set null,
  title text not null,
  summary text not null,
  category text not null,
  artifact_url text,
  tools_used text[] not null default '{}',
  score integer check (score >= 0 and score <= 100),
  is_public boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_portfolio_entries_user_updated
  on public.portfolio_entries (user_id, updated_at desc);

alter table public.portfolio_entries enable row level security;

drop policy if exists "Owners can view own portfolio entries" on public.portfolio_entries;
drop policy if exists "Anyone can view public portfolio entries" on public.portfolio_entries;
drop policy if exists "Owners can insert own portfolio entries" on public.portfolio_entries;
drop policy if exists "Owners can update own portfolio entries" on public.portfolio_entries;
drop policy if exists "Owners can delete own portfolio entries" on public.portfolio_entries;

create policy "Owners can view own portfolio entries"
  on public.portfolio_entries for select to authenticated
  using (auth.uid() = user_id);

create policy "Anyone can view public portfolio entries"
  on public.portfolio_entries for select to anon, authenticated
  using (is_public = true);

create policy "Owners can insert own portfolio entries"
  on public.portfolio_entries for insert to authenticated
  with check (auth.uid() = user_id);

create policy "Owners can update own portfolio entries"
  on public.portfolio_entries for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Owners can delete own portfolio entries"
  on public.portfolio_entries for delete to authenticated
  using (auth.uid() = user_id);

-- 4) Admin allow-list table (NO client insert/update/delete — manage only via SQL Editor)
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

drop policy if exists "Users can check own admin status" on public.admin_users;

create policy "Users can check own admin status"
  on public.admin_users for select to authenticated
  using (auth.uid() = user_id);

-- Helper predicate for admin-only RLS policies
create or replace function public.is_pathly_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_users where user_id = auth.uid()
  );
$$;

-- 5) Admin-managed AI tools catalogue
create table if not exists public.managed_tools (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  provider text not null,
  tagline text not null,
  category text not null,
  pricing_model text not null default 'Freemium' check (pricing_model in ('Free', 'Freemium', 'Paid')),
  level text not null default 'Beginner' check (level in ('Beginner', 'Intermediate', 'Advanced')),
  official_url text not null,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.managed_tools enable row level security;

drop policy if exists "Anyone can read published managed tools" on public.managed_tools;
drop policy if exists "Admins can manage tools" on public.managed_tools;

create policy "Anyone can read published managed tools"
  on public.managed_tools for select to anon, authenticated
  using (is_published = true or public.is_pathly_admin());

create policy "Admins can manage tools"
  on public.managed_tools for all to authenticated
  using (public.is_pathly_admin())
  with check (public.is_pathly_admin());

-- 6) Admin-managed practical learning tasks
create table if not exists public.managed_tasks (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text not null,
  level text not null default 'Beginner' check (level in ('Beginner', 'Intermediate', 'Advanced')),
  estimated_time text not null default '45 min',
  summary text not null,
  artifact_produced text not null,
  steps text[] not null default '{}',
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.managed_tasks enable row level security;

drop policy if exists "Anyone can read published managed tasks" on public.managed_tasks;
drop policy if exists "Admins can manage tasks" on public.managed_tasks;

create policy "Anyone can read published managed tasks"
  on public.managed_tasks for select to anon, authenticated
  using (is_published = true or public.is_pathly_admin());

create policy "Admins can manage tasks"
  on public.managed_tasks for all to authenticated
  using (public.is_pathly_admin())
  with check (public.is_pathly_admin());

-- Shared updated_at triggers
create or replace function public.set_row_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_portfolio_entries_updated_at on public.portfolio_entries;
create trigger set_portfolio_entries_updated_at
  before update on public.portfolio_entries
  for each row execute function public.set_row_updated_at();

drop trigger if exists set_managed_tools_updated_at on public.managed_tools;
create trigger set_managed_tools_updated_at
  before update on public.managed_tools
  for each row execute function public.set_row_updated_at();

drop trigger if exists set_managed_tasks_updated_at on public.managed_tasks;
create trigger set_managed_tasks_updated_at
  before update on public.managed_tasks
  for each row execute function public.set_row_updated_at();

-- To grant yourself admin access, run this once with your auth.users UUID (or email lookup):
-- insert into public.admin_users (user_id)
-- select id from auth.users where email = 'your-email@example.com'
-- on conflict (user_id) do nothing;
