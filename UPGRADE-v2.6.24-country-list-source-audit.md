# FindJobAfrica.com v2.6.24: Country list cleanup and feed-source audit

- Removed Libya (LY) and Niger (NE) from the public country chooser and server-side country allowlist, as requested.
- All other country cards and the Nigeria-first flow are preserved.
- Feed-source audit: the current non-Nigeria route constructs YubHub country-facet URLs for each selected country. YubHub's public country-feed directory currently documents seven country feeds (United States, United Kingdom, Canada, Germany, Australia, France and New Zealand), not African country feeds. Therefore this route does not establish confirmed live feed coverage for Ghana, South Africa, Rwanda, Uganda, Egypt, Tunisia, Morocco or the other African countries.
- Do not describe every country as having a live source until a source/feed is verified. Nigeria continues to use the existing internal jobs database and MyJobMag importer.
- No database migration required.
