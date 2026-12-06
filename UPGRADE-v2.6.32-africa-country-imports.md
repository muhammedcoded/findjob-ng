# v2.6.32 African country job imports

## Included now
- The existing MyJobMag importer now reads the Nigeria, Ghana, Kenya and South Africa editions. Nigeria keeps its original external IDs so existing imported vacancies are updated instead of duplicated.
- MyJobMag job details are fetched only from the approved MyJobMag edition domains. Description, location, expiry and employer application extraction reuse the Nigeria enrichment flow.
- Ghana, Kenya and South Africa records are saved with GH, KE and ZA country codes.
- South Africa has an additional Jobiba XML country feed adapter fallback. Jobiba's published feed docs say it is free, no-key and routes applications through its own apply URL. Source attribution and original apply URL are preserved.
- These imported vacancies enter the existing admin review queue. No auto-publish change.
- Nigeria public listing query now excludes non-Nigerian country-code records while still including legacy records where country_code is null.

## Railway optional feed URL overrides
- `MYJOBMAG_GH_FEED_URL`
- `MYJOBMAG_KE_FEED_URL`
- `MYJOBMAG_ZA_FEED_URL`

Defaults follow the MyJobMag Nigeria feed URL pattern. The feed pages for each edition are public, but if a particular edition uses a different direct XML endpoint, set the exact URL in its override.

## Remaining selected countries
The following markets still need a provider-approved live feed/API URL before they can import reliably: Uganda, Tanzania, Rwanda, Egypt, Morocco, Tunisia, Ethiopia, Zambia, Zimbabwe, Côte d'Ivoire, Cameroon and Senegal. The existing `AFRICA_<CODE>_RSS_URLS` settings support up to five comma-separated HTTPS RSS, Atom or JSON Feed URLs per market. Do not use a board homepage as a feed URL. Obtain permission for commercial republication before connecting a provider.

## Database
No migration is needed if the `country_code` field from v2.6.27 is already installed.
