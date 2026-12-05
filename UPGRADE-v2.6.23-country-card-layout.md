# FindJobAfrica.com v2.6.23: Central country card layout

## Changes
- Moved the African country selector into the central job-listing column.
- Preserved the left Browse Categories sidebar and right advertising sidebar in their existing three-column layout.
- Added large, animated, shadowed country tiles with flags and arrow affordances, three columns on desktop and two on narrow screens.
- Initial homepage view shows the country chooser. Selecting a country replaces the chooser with that country's latest job listing in the same central column without a full-page reload.
- Added a country dropdown beside sorting controls on job listings for switching countries.
- Nigeria continues to use the existing internal jobs API. Other countries continue to use the existing `/api/africa-jobs` provider route.
- Updated hero headline to “Find your dream with just a few clicks.” and supporting copy to the approved wording.

## Deployment
No database migration is required. Replace the project source and redeploy. Hard-refresh the browser after deployment.
