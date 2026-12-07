# FindJobAfrica v2.6.37

## Fixes

1. Fixed multi-line country feed URL validation so all configured URLs are parsed and fetched individually.
2. Added safe HTTPS redirect handling for RSS, Atom and JSON sources, with a four-redirect limit.
3. Improved JSON feed field mapping for company, location, application destination, date and nested response arrays.
4. Appended the country name to city-only feed locations for reliable country labelling.
5. Improved double-escaped HTML and malformed job description cleanup.
6. Extended Admin's imported-job cleanup action to all 16 country feed sources.
7. Corrected newest-first listing sort to use publication/import time and creation time as a tie-breaker.
8. Fixed job detail Back to jobs navigation to return to the original country/listing page.
9. Removed the partner-feed attribution paragraph and source credit text from public job pages.
10. Localised employer plan display amounts by visitor IP country. Paystack continues to charge NGN.

## Database

No new SQL migration is required for v2.6.37. The v2.6.35 country source manager migration must already have been applied.

## Validation

Run `npm test` after extraction. Feed availability still depends on valid provider URLs and live network access from Railway. A country with a blank Admin feed URL or an unavailable provider cannot import vacancies until a valid source is configured.
