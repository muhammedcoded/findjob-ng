# FindJobAfrica v2.6.19

## Changes
- Rebranded public header/footer text and browser title to FindJobAfrica.com.
- Preserved Nigeria's existing `/api/jobs` database-backed feed as the default country experience.
- Added a three-column animated African country selector to the homepage.
- Added country-specific external job feed endpoint backed by YubHub's public country JSON feeds for non-Nigeria tabs.
- Added required YubHub attribution below externally sourced listings.
- External listings link applicants to the source/employer application URL; they are not copied into the FindJobAfrica jobs database.

## External provider notes
YubHub documents public JSON/RSS/XML feeds and CC BY 4.0 reuse with attribution. Country feed availability depends on the provider's current country coverage. A country with no feed or no current jobs displays an empty/error state rather than fabricated listings.

## Deployment
- No SQL migration required.
- Set Railway `SITE_URL=https://findjobafrica.com` after the custom domain is connected.
- Update Supabase Auth Site URL and Redirect URLs to the FindJobAfrica domain before using email confirmations/password resets on the new domain.
- Configure DNS and Railway custom domain separately. Keep the old domain redirecting to the new domain after verification.
