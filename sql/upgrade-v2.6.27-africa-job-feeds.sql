-- FindJobAfrica v2.6.27: country-aware partner feeds
-- Run once in Supabase SQL Editor before deploying this version.
alter table public.jobs add column if not exists country_code text;
create index if not exists jobs_country_idx on public.jobs(country_code,status,published_at desc);
insert into public.sources(source_key,title,enabled,auto_publish)
values ('africa_rss','African RSS / JSON feeds and Jobiba global country feed',false,false)
on conflict(source_key) do nothing;
