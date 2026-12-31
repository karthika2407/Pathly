-- Pathly Phase 3 Schema & Row-Level Security (RLS)
-- Run this script once in your Supabase project's SQL Editor.

create table if not exists public.learner_states (
  user_id uuid primary key references auth.users (id) on delete cascade,
  profile jsonb,
  roadmap jsonb,
  completed_milestone_ids text[] not null default '{}',
  bookmarked_tool_slugs text[] not null default '{}',
  compare_tool_slugs text[] not null default '{}',
  updated_at timestamptz not null default now()
);

-- Keep updated_at current on every update
create or replace function public.handle_learner_state_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_learner_states_updated_at on public.learner_states;
create trigger set_learner_states_updated_at
  before update on public.learner_states
  for each row
  execute function public.handle_learner_state_updated_at();

-- Enable strict Row-Level Security
alter table public.learner_states enable row level security;

-- Drop existing policies so script is safe to re-run
drop policy if exists "Learners can view own state" on public.learner_states;
drop policy if exists "Learners can insert own state" on public.learner_states;
drop policy if exists "Learners can update own state" on public.learner_states;
drop policy if exists "Learners can delete own state" on public.learner_states;

create policy "Learners can view own state"
  on public.learner_states
  for select
  to authenticated
  using (auth.uid() = user_id);

create policy "Learners can insert own state"
  on public.learner_states
  for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "Learners can update own state"
  on public.learner_states
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Learners can delete own state"
  on public.learner_states
  for delete
  to authenticated
  using (auth.uid() = user_id);
