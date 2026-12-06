# v2.6.31 dashboard and navigation fixes

- Browse Categories is hidden only on the clean homepage landing state; it remains on job listing and content pages.
- Country and region dropdowns no longer trigger navigation from click events. They update only on selection change, preventing the menu from being destroyed as it opens.
- Employer job posting form now has country and state/province/region selectors. The selected ISO country code is saved to jobs.country_code, and the human-readable region and country are saved in location.
- African country job results include employer-posted vacancies carrying the matching country_code.
- Blog pages now retain both left and right advertising sidebars.
- Employer plan prices show a local-currency estimate based on visitor IP country and current FX rates when lookup services are available. NGN remains the authoritative amount in the dashboard, checkout and Paystack transaction. If lookup fails, NGN remains displayed.
- No new Supabase migration is required if v2.6.27 migration has already been applied (country_code column).

## African job fetching status

The importer reads the 15 configured country environment variables:
`AFRICA_GH_RSS_URLS`, `AFRICA_ZA_RSS_URLS`, `AFRICA_KE_RSS_URLS`, `AFRICA_UG_RSS_URLS`, `AFRICA_TZ_RSS_URLS`, `AFRICA_RW_RSS_URLS`, `AFRICA_EG_RSS_URLS`, `AFRICA_MA_RSS_URLS`, `AFRICA_TN_RSS_URLS`, `AFRICA_ET_RSS_URLS`, `AFRICA_ZM_RSS_URLS`, `AFRICA_ZW_RSS_URLS`, `AFRICA_CI_RSS_URLS`, `AFRICA_CM_RSS_URLS`, and `AFRICA_SN_RSS_URLS`.
Each accepts up to five comma-separated HTTPS RSS, Atom or JSON Feed URLs. Admin can trigger a sync and review imported records. The app does not scrape arbitrary job-board pages. A country returns jobs only when a configured feed actually supplies them. Obtain the feed endpoint and commercial republication permission from each provider before configuring it.

## MyJobMag country editions now included in the same importer

The existing `myjobmag` source now imports the Nigeria edition plus Ghana, Kenya and South Africa editions. Their RSS feed pages are publicly documented by MyJobMag:
- Ghana: https://www.myjobmagghana.com/feeds/
- Kenya: https://www.myjobmag.co.ke/feeds/
- South Africa: https://www.myjobmag.co.za/feeds/

Default country feed paths follow the existing Nigeria feed convention. If a publisher supplies a different direct XML URL, set `MYJOBMAG_GH_FEED_URL`, `MYJOBMAG_KE_FEED_URL`, or `MYJOBMAG_ZA_FEED_URL` in Railway. Only approved MyJobMag hosts are fetched for job details. These imports are assigned country codes GH, KE and ZA and enter the same admin review workflow as Nigerian imports.

South Africa also has a Jobiba country XML feed fallback at `https://jobiba.com/feeds/za/feed.xml`. Jobiba's feed documentation says its country feeds are free, have no key requirement, and link applicants through Jobiba's own apply flow. The source link is preserved.

The other selected countries continue to use `AFRICA_<CODE>_RSS_URLS` when a provider has a valid RSS, Atom or JSON Feed endpoint and grants republication permission. We have not invented direct feeds for boards that do not publish one.
