# FindJobAfrica v2.6.40: Employer pricing page loading fix

## Fix
- Render the public route before waiting for `/api/config`, so `/become-an-employer` displays its pricing content immediately even when Supabase settings, ads or widgets respond slowly.
- Load public configuration in the background with a five-second client wait limit. When it arrives, refresh branding, account navigation and advertising. Refresh employer pricing once settings are available.
- Limit server-side site-settings injection to a 2.5-second wait, allowing the HTML shell to be served if the settings database is slow or temporarily unavailable.

## Database
No SQL migration required.

## Deployment
Replace the project files with this release and deploy. If the page still hangs after this release, inspect Railway logs and `/api/config` because the underlying Supabase configuration request may still be failing, although it will no longer block the pricing page.
