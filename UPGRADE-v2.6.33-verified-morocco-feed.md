# FindJobAfrica v2.6.33: verified Morocco RSS source

## Changes
- Added the verified DREAMJOB.MA RSS endpoint as the default Morocco (MA) feed: `https://www.dreamjob.ma/feed/`.
- Reuses the existing `africa_rss` importer, duplicate detection, country tagging, pending-review workflow, source status tracking and shared automatic fetch schedule.
- Admin Job Sources instructions now identify the configured South Africa and Morocco defaults and explain that other country URLs must be tested before activation.

## Existing setup
- No database migration is required.
- Ensure the `africa_rss` source row from migration `upgrade-v2.6.27-africa-job-feeds.sql` exists and is enabled in Admin > Job Sources.
- The existing shared scheduler remains unchanged (default 180 minutes / 3 hours).
- `AFRICA_MA_RSS_URLS` can override the default feed. `AFRICA_ZA_RSS_URLS` can override the Jobiba default.

## Scope and verification
- DREAMJOB.MA feed endpoint and recent job-post content were independently verified through a live RSS directory listing. The feed includes some non-job posts, so imported records must remain in Pending Review.
- This build environment could not resolve external domains for direct HTTP fetch tests. Verify the first Railway sync in Admin > Job Sources before enabling any auto-publication.
- No feed URLs have been invented for the other 11 markets. They remain configurable through the existing `AFRICA_<ISO_CODE>_RSS_URLS` variables after their providers' official feeds and reuse terms are confirmed.
