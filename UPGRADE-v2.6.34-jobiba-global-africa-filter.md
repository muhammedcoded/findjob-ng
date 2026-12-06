# FindJobAfrica v2.6.34: Jobiba global feed country filtering

- Added Jobiba's documented free worldwide XML feed as an additional input to the existing `africa_rss` importer.
- The importer follows Jobiba's documented Atom `rel=next` pagination links, with a bounded six-page scan per scheduled run.
- It imports only listings whose location explicitly identifies one of the six outstanding markets: Tanzania (TZ), Rwanda (RW), Egypt (EG), Tunisia (TN), Ethiopia (ET), or Zimbabwe (ZW). It does not infer a country from a city name or import unrelated worldwide jobs into an African country.
- Jobiba job IDs are namespaced as `JOBIBA:` to avoid collisions with other providers. Duplicate detection and the existing Pending Review workflow remain in place.
- Jobiba's feed uses Jobiba listing URLs and Jobiba application URLs. It does not expose employer application destinations in the feed. Admins must review the destination and source attribution before publishing.
- The existing shared automatic fetch schedule is unchanged. The Jobiba global feed is checked whenever the `africa_rss` source is enabled.
- Jobwatch was not integrated because its published terms prohibit copying/modifying/distributing its content without permission. YubHub was not integrated because its terms prohibit redistribution without written consent, despite the separate CC BY data statement. Written clarification/permission is required before using either for a commercial job board.

## Verification

- Automated unit tests cover country matching for all six target markets and ensure Nigeria and generic Africa locations are not misclassified.
- Live HTTP fetch could not be completed in the build environment because external DNS resolution is unavailable. The endpoint is documented by Jobiba, but the first Railway fetch must confirm that it currently returns African listings. Do not mark these six countries as live-populated until Admin shows successful imports.
