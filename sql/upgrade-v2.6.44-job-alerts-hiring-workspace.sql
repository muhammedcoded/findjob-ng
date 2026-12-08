-- FindJobAfrica v2.6.44: candidate job alerts and employer hiring workspace.
-- Safe to run after the v2.6.43 release and existing v2.6 migrations.

alter table public.jobs add column if not exists must_have_requirements jsonb not null default '[]'::jsonb;

alter table public.job_applications
  add column if not exists pipeline_stage text not null default 'new',
  add column if not exists must_have_requirements jsonb not null default '[]'::jsonb,
  add column if not exists internal_note text not null default '',
  add column if not exists shortlisted_at timestamptz;

alter table public.job_applications drop constraint if exists job_applications_pipeline_stage_check;
alter table public.job_applications add constraint job_applications_pipeline_stage_check
  check (pipeline_stage in ('new','screening','interview','offer','hired','rejected'));
create index if not exists job_applications_pipeline_idx on public.job_applications(employer_id,pipeline_stage,created_at desc);

create table if not exists public.employer_interviews (
  id uuid primary key default gen_random_uuid(),
  employer_id uuid not null references public.employers(id) on delete cascade,
  application_id uuid not null references public.job_applications(id) on delete cascade,
  scheduled_at timestamptz not null,
  duration_minutes integer not null default 45 check(duration_minutes between 15 and 240),
  meeting_url text,
  interview_type text not null default 'video' check(interview_type in ('video','phone','onsite')),
  notes text not null default '',
  status text not null default 'scheduled' check(status in ('scheduled','completed','cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists employer_interviews_employer_idx on public.employer_interviews(employer_id,scheduled_at asc);

create table if not exists public.job_alerts (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  keywords text not null default '',
  category text not null default '',
  location text not null default '',
  country_code text not null default 'NG',
  frequency text not null default 'daily' check(frequency in ('daily','weekly')),
  manage_token uuid not null unique default gen_random_uuid(),
  active boolean not null default true,
  consent_at timestamptz not null default now(),
  last_sent_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists job_alerts_active_idx on public.job_alerts(active,frequency,last_sent_at);
create index if not exists job_alerts_email_idx on public.job_alerts(lower(email));

create table if not exists public.job_alert_deliveries (
  id uuid primary key default gen_random_uuid(),
  alert_id uuid references public.job_alerts(id) on delete set null,
  email text not null,
  subject text not null,
  delivery_type text not null default 'digest' check(delivery_type in ('confirmation','digest')),
  job_count integer not null default 0,
  status text not null check(status in ('sent','failed','skipped')),
  provider_id text,
  error text,
  created_at timestamptz not null default now()
);
create index if not exists job_alert_deliveries_created_idx on public.job_alert_deliveries(created_at desc);

alter table public.employer_interviews enable row level security;
alter table public.job_alerts enable row level security;
alter table public.job_alert_deliveries enable row level security;
revoke all on public.employer_interviews,public.job_alerts,public.job_alert_deliveries from anon,authenticated;
grant all on public.employer_interviews,public.job_alerts,public.job_alert_deliveries to service_role;
