-- FindJobAfrica.com v2.6.22 brand and domain settings.
-- Safe to run once after deploying the matching application release.
-- This updates legacy default branding and seeded CMS copy, not user-created content indiscriminately.

update public.site_settings set value='FindJobAfrica.com' where key='site_title' and (value is null or value='' or lower(value)='findjob.ng');
update public.site_settings set value='Discover jobs in Nigeria and across Africa. Explore opportunities by country, find trusted employers and apply directly with FindJobAfrica.com.' where key='site_description' and (value is null or value='' or value ilike 'Latest jobs in Nigeria%');
update public.site_settings set value='FindJobAfrica.com connects job seekers with opportunities across Africa. Explore vacancies by country, discover employers and sectors, and follow clear application links to take the next step in your career. Job discovery is free for candidates.' where key='footer_text' and (value is null or value='' or value ilike '%Findjob.ng%');
update public.site_settings set value='hello@findjobafrica.com' where key='contact_email' and (value ilike '%@findjob.ng' or value='job-submission@findjob.ng');

-- Update only legacy seeded/system pages that still contain the old brand/domain.
update public.content
set title=replace(title,'Findjob.ng','FindJobAfrica.com'),
    body=replace(replace(replace(body,'Findjob.ng','FindJobAfrica.com'),'job-submission@findjob.ng','jobs@findjobafrica.com'),'ads@findjob.ng','ads@findjobafrica.com'),
    summary=replace(summary,'Findjob.ng','FindJobAfrica.com'),
    seo_title=replace(seo_title,'Findjob.ng','FindJobAfrica.com'),
    seo_description=replace(seo_description,'Findjob.ng','FindJobAfrica.com'),
    updated_at=now()
where body ilike '%Findjob.ng%' or body ilike '%@findjob.ng%' or title ilike '%Findjob.ng%' or seo_title ilike '%Findjob.ng%';
