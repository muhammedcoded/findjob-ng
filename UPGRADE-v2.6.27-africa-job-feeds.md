# FindJobAfrica v2.6.27: African job feeds and description cleanup

## What changed
- Replaced the unverified YubHub country endpoint with country-specific published listings stored in the FindJobAfrica database.
- Added an Africa RSS/Atom/JSON Feed importer for the 15 non-Nigerian markets approved for this project.
- Feed URLs are supplied through country-specific Railway environment variables. This avoids pretending that a job board has a working public feed when it does not.
- Imported African jobs are assigned a country code and enter Pending Review. Auto-publishing is not enabled for this source.
- Country pages now open the normal FindJobAfrica job detail page, so the complete cleaned description and application instructions are shown using the existing job detail layout.
- Description sanitization removes common advertising, sharing, newsletter, navigation and empty markup fragments; preserves safe headings, paragraphs, lists and links; and normalizes whitespace.
- The admin cleanup action now covers MyJobMag and imported African feed jobs.

## Supabase migration
Run `sql/upgrade-v2.6.27-africa-job-feeds.sql` once in the Supabase SQL Editor before deploying.

## Railway environment variables
Set one or more comma-separated HTTPS feed URLs per country, only after confirming the provider publishes a supported feed and permits commercial display/redistribution:

- `AFRICA_GH_RSS_URLS`
- `AFRICA_ZA_RSS_URLS`
- `AFRICA_KE_RSS_URLS`
- `AFRICA_UG_RSS_URLS`
- `AFRICA_TZ_RSS_URLS`
- `AFRICA_RW_RSS_URLS`
- `AFRICA_EG_RSS_URLS`
- `AFRICA_MA_RSS_URLS`
- `AFRICA_TN_RSS_URLS`
- `AFRICA_ET_RSS_URLS`
- `AFRICA_ZM_RSS_URLS`
- `AFRICA_ZW_RSS_URLS`
- `AFRICA_CI_RSS_URLS`
- `AFRICA_CM_RSS_URLS`
- `AFRICA_SN_RSS_URLS`

Supported inputs are RSS, Atom and JSON Feed/JSON arrays with job records. URLs must be HTTPS. The importer does not scrape arbitrary job-board HTML pages. A job needs a valid original listing URL; it remains pending until editorial review confirms its description and employer application destination. No feed URL is configured by default, because a public website URL is not proof of a supported feed or republication permission.

## Enable and run
1. Run the SQL migration.
2. Add the approved feed URLs as Railway variables and redeploy.
3. In Staff Dashboard → Job Sources, enable **Approved African country RSS / JSON feeds**.
4. Click **Fetch latest vacancies now**.
5. Review imported jobs in Pending Review. Confirm the employer destination, country and full description before publishing.

## Safety and accuracy
- Feed items are never auto-published by this adapter.
- The job-board listing URL is kept as the source URL. It is not automatically treated as the employer's application URL.
- Descriptions are sanitized before storage and rendered in the normal job detail view.
- The importer does not manufacture jobs or invent application links.
- Confirm the source's terms and permission before adding its feed URL. Some providers prohibit commercial redistribution.

## Verification
Run `npm test`, `node --check server.mjs`, `node --check sources.mjs`, and `node --check public/assets/app.js`.
