# FindJobAfrica v2.6.20

- Added Burundi (BI) and Equatorial Guinea (GQ) to the public country selector.
- Added matching server-side country labels to `/api/africa-jobs`.
- Updated public asset cache-busting version.
- Africa country selector now includes all 54 internationally recognized African states.

No database migration is required.

Note: country selection and server routing are implemented, but live job availability depends on the configured external provider actually publishing a feed for each country. Do not assume a feed exists simply because a country is selectable.
