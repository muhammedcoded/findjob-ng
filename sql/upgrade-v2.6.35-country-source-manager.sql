-- FindJobAfrica v2.6.35: individual country feed controls and automatic publishing
-- Run once in Supabase SQL Editor before deploying v2.6.35.
alter table public.sources add column if not exists feed_url text;
alter table public.sources add column if not exists source_country text;
alter table public.sources add column if not exists source_code text;
insert into public.sources(source_key,title,source_country,source_code,feed_url,enabled,auto_publish) values
('country_ng','Nigeria job feed','Nigeria','NG','https://www.myjobmag.com/feeds/ng/jobsxml.xml',false,true),
('country_gh','Ghana job feed','Ghana','GH','https://www.myjobmagghana.com/feeds/gh/jobsxml.xml',false,true),
('country_za','South Africa job feed','South Africa','ZA','https://www.myjobmag.co.za/feeds/za/jobsxml.xml',false,true),
('country_ke','Kenya job feed','Kenya','KE','https://www.myjobmag.co.ke/feeds/ke/jobsxml.xml',false,true),
('country_ug','Uganda job feed','Uganda','UG','',false,true),
('country_tz','Tanzania job feed','Tanzania','TZ','',false,true),
('country_rw','Rwanda job feed','Rwanda','RW','',false,true),
('country_eg','Egypt job feed','Egypt','EG','',false,true),
('country_ma','Morocco job feed','Morocco','MA','https://www.dreamjob.ma/feed/',false,true),
('country_tn','Tunisia job feed','Tunisia','TN','',false,true),
('country_et','Ethiopia job feed','Ethiopia','ET','',false,true),
('country_zm','Zambia job feed','Zambia','ZM','',false,true),
('country_zw','Zimbabwe job feed','Zimbabwe','ZW','',false,true),
('country_ci','Côte d''Ivoire job feed','Côte d''Ivoire','CI','',false,true),
('country_cm','Cameroon job feed','Cameroon','CM','',false,true),
('country_sn','Senegal job feed','Senegal','SN','',false,true)
on conflict(source_key) do update set source_country=excluded.source_country,source_code=excluded.source_code,feed_url=coalesce(nullif(public.sources.feed_url,''),excluded.feed_url);

-- Enable auto-publishing for imported source jobs only when a direct application URL is available.
update public.sources set auto_publish=true where source_key like 'country_%' or source_key in ('myjobmag','africa_rss','remote_ats');
