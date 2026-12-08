# FindJobAfrica v2.6.53: job-alert success confirmation and canonical URLs

This is a focused patch built on the working v2.6.52 source.

## 1. Canonical public URLs
- Job-alert confirmation emails now use `https://findjobafrica.com/job-alerts?token=...`.
- Daily and weekly digest emails use `https://findjobafrica.com` for job links and alert-management links.
- Server-generated public redirects, SEO canonical URLs, sitemap links, and employer password-reset/signup redirects use `https://findjobafrica.com`, not the Railway service hostname.
- This change is independent of an old `SITE_URL` value that may still be present in Railway variables.

## 2. Visible success popup
- Successful job-alert submissions now open a dedicated success dialog.
- It displays a clear success icon, “You're all set!” heading and the confirmation message.
- It applies to the homepage inline form, the homepage popup form and the standalone job-alert form.
- The original popup closes after a successful subscription, then the success confirmation appears.
- Failed email delivery does not display a false success confirmation. The form shows the returned warning instead.
- The success dialog can be dismissed using Done, clicking the backdrop or pressing Escape.

## 3. Existing rules preserved
- Homepage-only popup and inline capture.
- Existing 3-minute popup delay and 24-hour cooldown.
- Country, state/region, 1-5 categories, daily/weekly frequency and consent.
- Existing database alert records, management tokens, unsubscribe flow and Resend delivery.

## Railway and Supabase configuration
After deployment, set the Railway variable on both the website service and cron worker to:

```env
SITE_URL=https://findjobafrica.com
```

The current alert email code now enforces the canonical domain even if an old Railway URL remains in `SITE_URL`, but keeping the variable correct is recommended for consistency and future integrations.

In Supabase Dashboard, open Authentication > URL Configuration:
- Set Site URL to `https://findjobafrica.com`
- Add `https://findjobafrica.com/**` to Redirect URLs
- Keep any required local development redirect URLs separately

No SQL migration and no new Resend API key are required.

## Important note about previously sent emails
Emails already delivered cannot be rewritten. Their links will still contain the old Railway hostname. New confirmation and digest emails generated after this release will use `https://findjobafrica.com`.

## Verification
- 92 automated tests passed.
- `node --check` passed for the application, server, cron worker, alert email module and test file.
- Local server and static asset smoke tests are run before packaging.
- This patch is packaged but has not been deployed to the live Railway service.
