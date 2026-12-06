# FindJobAfrica v2.6.36

## Public country chooser
- Removed the extra “Browse all 16 countries” button inside the country selection panel. The existing hero shortcut to browse jobs by country remains available.
- Changed the country heading to Raleway, medium weight, with a lighter appearance.

## Job description repair
- Server-side description sanitization removes malformed `class="read-sub-top">` fragments and repeated leading `>` characters in list items and paragraphs.
- The public job detail renderer also repairs already-stored descriptions, so previously imported records display cleanly without requiring a re-import.

## Individual country feeds in Admin
- Each of the 16 country source cards accepts up to five authorised HTTPS RSS, Atom or JSON feed URLs, one per line. Commas and semicolons are also accepted.
- Manual country fetch tries every configured URL and combines valid records. Each feed error is retained in the source result; if every configured feed fails, the source reports an error.
- A country with no confirmed feed can remain blank until an approved provider URL is available.

## SQL
No new SQL is required if `sql/upgrade-v2.6.35-country-source-manager.sql` has already been run. If not, run that migration once before deployment to create the 16 country source records and `feed_url` field.

## Verification
- `node --check` passed for server, importer, library and frontend JavaScript.
- Automated tests: 68 passed.
- External provider feeds and Railway deployment have not been live-tested from this environment.
