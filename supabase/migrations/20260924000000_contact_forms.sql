-- Inbound forms from geassforge.com: "Get in touch" (feature requests, ideas,
-- complaints) and early-access signups. Rows are written only by the website's
-- server actions using the service role; RLS is enabled with no policies and
-- anon/authenticated grants are revoked, so nothing is readable or writable
-- through the public API. Review submissions in the Supabase dashboard.

create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid (),
  created_at timestamptz not null default now(),
  category text not null check (category in ('feature_request', 'idea', 'complaint')),
  app text not null default 'general' check (app in ('linkverse', 'paisa', 'general')),
  name text check (char_length(name) <= 120),
  email text not null check (char_length(email) <= 254),
  message text not null check (char_length(message) between 1 and 5000),
  source text check (char_length(source) <= 64),
  user_agent text check (char_length(user_agent) <= 512),
  status text not null default 'new' check (status in ('new', 'read', 'done'))
);

comment on table public.contact_submissions is 'Get-in-touch form submissions from geassforge.com (feature requests, ideas, complaints). Written by the website server only; set status to read/done while triaging.';

create index if not exists contact_submissions_created_at_idx on public.contact_submissions (created_at desc);

create table if not exists public.early_access_signups (
  id uuid primary key default gen_random_uuid (),
  created_at timestamptz not null default now(),
  app text not null check (app in ('paisa', 'linkverse')),
  email text not null check (char_length(email) <= 254),
  name text check (char_length(name) <= 120),
  note text check (char_length(note) <= 1000),
  source text check (char_length(source) <= 64)
);

comment on table public.early_access_signups is 'Early-access requests from geassforge.com. One row per app per email (case-insensitive). Written by the website server only.';

create unique index if not exists early_access_signups_app_email_key on public.early_access_signups (app, lower(email));

alter table public.contact_submissions enable row level security;
alter table public.early_access_signups enable row level security;

revoke all on public.contact_submissions from anon, authenticated;
revoke all on public.early_access_signups from anon, authenticated;
