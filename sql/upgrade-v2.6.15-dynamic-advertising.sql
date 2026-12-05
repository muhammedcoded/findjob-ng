-- Findjob.ng v2.6.15 dynamic advertising manager.
-- Safe to run more than once. Preserves existing advertising records.
alter table public.ads add column if not exists format text not null default 'responsive';
alter table public.ads add column if not exists page_target text not null default 'all';
alter table public.ads add column if not exists sort_order integer not null default 0;
alter table public.ads add column if not exists placement_group text not null default 'right';
alter table public.ads add column if not exists adsense_code text;
update public.ads
set placement_group = case
  when slot like 'left-%' then 'left'
  when slot like 'right-%' then 'right'
  when slot like 'banner-%' or slot='center-banner' then 'banner'
  when slot like 'inline-%' or slot like 'post-%' then 'inline'
  else coalesce(nullif(placement_group,'sidebar'),'right')
end;
create index if not exists ads_group_order_idx on public.ads(placement_group,sort_order);
