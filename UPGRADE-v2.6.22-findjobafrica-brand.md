# FindJobAfrica.com v2.6.22 brand refresh

- Refined the public hero message to position the platform as an African job discovery destination while retaining Nigeria as the default country feed.
- Added a custom FindJobAfrica brand mark and favicon; preserved the Admin-uploaded logo override.
- Updated public metadata, share labels, page titles, footer copy and advertiser contact copy for FindJobAfrica.com.
- Updated feed-reader user-agent identifiers to FindJobAfrica.
- Updated legacy default site settings and seeded CMS content through `sql/upgrade-v2.6.22-findjobafrica-brand.sql`.
- No job, employer, payment, application, staff, advertising inventory or feed records are deleted or rewritten by the migration.

## Deployment

1. Back up Supabase and the current Railway deployment.
2. Deploy the project from the repository root using the root Dockerfile.
3. Set Railway `SITE_URL=https://findjobafrica.com` after Railway has issued the HTTPS certificate for the custom domain.
4. Run `sql/upgrade-v2.6.22-findjobafrica-brand.sql` in Supabase SQL Editor.
5. In Supabase Authentication URL Configuration, set Site URL to `https://findjobafrica.com` and add `https://findjobafrica.com/**` plus the exact auth callback routes used by the app.
6. Update Paystack callback and webhook URLs to the new domain. Preserve the Railway URL as a temporary redirect during rollout if needed.
7. Create and test the new `@findjobafrica.com` mailboxes/aliases before relying on the updated public contact addresses.
8. Redirect the old domain to the new domain only after the new domain, authentication, payment callbacks and email routing have been tested.

The code and SQL cannot configure DNS, Railway domain verification, Supabase dashboard settings, Paystack dashboard URLs or mailboxes automatically.
