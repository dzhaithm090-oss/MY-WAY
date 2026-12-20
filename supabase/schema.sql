-- ============================================================================
-- MY WAY — single-user private sync schema (run once in Supabase SQL Editor)
-- ============================================================================
-- One generic table holds every module's rows, keyed by (entity, entity_id),
-- scoped to the owning user. Row-Level Security guarantees a signed-in account
-- can only ever read/write its OWN rows. The anon key shipped in the frontend
-- is safe BECAUSE of these policies. The service-role key is never used by the
-- app and must never be placed in frontend code or env.

create table if not exists public.records (
  user_id    uuid        not null default auth.uid() references auth.users(id) on delete cascade,
  entity     text        not null,
  entity_id  text        not null,
  payload    jsonb       not null default '{}'::jsonb,
  deleted    boolean     not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, entity, entity_id)
);

create index if not exists records_user_updated_idx
  on public.records (user_id, updated_at);

alter table public.records enable row level security;

-- Owner-only access. (Drop-if-exists keeps this script re-runnable.)
drop policy if exists records_select_own on public.records;
drop policy if exists records_insert_own on public.records;
drop policy if exists records_update_own on public.records;
drop policy if exists records_delete_own on public.records;

create policy records_select_own on public.records
  for select using (auth.uid() = user_id);
create policy records_insert_own on public.records
  for insert with check (auth.uid() = user_id);
create policy records_update_own on public.records
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy records_delete_own on public.records
  for delete using (auth.uid() = user_id);

-- Table privileges. RLS alone is not enough: a role also needs the table grant.
-- The signed-in ("authenticated") role may touch the table — RLS above still
-- limits it to its OWN rows. The public ("anon") role gets nothing, so the
-- publishable key shipped in the frontend cannot read any data until a user
-- logs in. (Idempotent and safe to re-run.)
grant select, insert, update, delete on public.records to authenticated;
revoke all on public.records from anon;

-- ----------------------------------------------------------------------------
-- IMPORTANT — close public registration (single-user app):
--   Dashboard → Authentication → Providers → Email:
--     * keep "Email" enabled (for login)
--     * turn OFF "Allow new users to sign up"  (Dashboard → Authentication → Sign In / Providers)
--   Then create your ONE account:
--     Dashboard → Authentication → Users → "Add user" → set your email + password
--     (optionally tick "Auto Confirm User" so no email confirmation is needed).
-- ----------------------------------------------------------------------------
