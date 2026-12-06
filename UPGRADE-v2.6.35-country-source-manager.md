# FindJobAfrica v2.6.35

## Supabase
Run `sql/upgrade-v2.6.35-country-source-manager.sql` once. This migration adds the feed URL and country metadata columns and creates one individual source record for each of the 16 approved markets.

## Admin
Open Admin → Job Sources. Each country has its own HTTPS RSS, Atom or JSON feed URL, enable toggle, automatic-publishing toggle, last-fetch/error status and individual Fetch button. Enter a provider feed URL only after confirming the provider offers that feed and permits republication. Save and enable the source before fetching it.

## Publishing
Enabled sources auto-publish jobs with a valid application destination. Country feeds preserve their country code and use the existing automatic category classifier. Items without a usable application destination are skipped rather than sent to Pending Review. Worldwide remote jobs are only accepted when they explicitly permit worldwide applicants and include an employer-hosted application link.

## Login and navigation
Incorrect staff credentials now return HTTP 401 with a clear warning message. Country listings include a Back to country selection button, and the homepage hero has a Browse jobs by country shortcut.

The existing shared three-hour scheduler is unchanged.
