# FindJobAfrica v2.6.49: Homepage job-alert design

## Scope
This update is deliberately limited to the homepage job-alert signup experience and the approved transparent FindJobAfrica logo within that experience. It does not modify employer dashboards, candidate dashboards, authentication, payments, job feeds, database schema, or existing hiring functionality.

## Changes
- Rebuilt the homepage job-alert section to match the supplied approved modal reference.
- Rebuilt the popup using the same card layout, logo, envelope/bell illustration, headings, form fields, benefits strip and subscription action.
- Added the supplied transparent FindJobAfrica logo asset at `public/assets/findjobafrica-logo-transparent.webp`.
- Kept the popup delay at three minutes and local-storage cooldown at 24 hours.
- Restricted the inline signup section and popup to the unfiltered homepage route only. They do not appear on employer or candidate dashboards or other pages.
- The `/job-alerts` page no longer offers a second public signup form. Private token-based alert management and unsubscribe links remain available.
- Job alert preferences follow country, state/region, categories (1 to 5), then daily/weekly frequency. No job title or keyword field is included.
- Existing job-alert API payload and database model are preserved. No SQL migration or Railway environment variable changes are required.

## Deployment
Replace the project files with this package, commit and push to GitHub, then allow Railway to redeploy. Hard-refresh the homepage after deployment.
