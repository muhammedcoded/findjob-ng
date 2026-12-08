# FindJobAfrica v2.6.54: Branded employer password reset

Based on v2.6.53. Adds a branded Supabase recovery verification route while preserving the existing employer password update endpoint and UI.

## Changes
- Adds `GET /auth/verify?token_hash=...&type=recovery`.
- Verifies the one-time recovery token server-side through Supabase Auth using `SUPABASE_ANON_KEY`.
- Redirects successful verification to `/employer-reset-password` with the short-lived access token in the URL fragment, which is not sent in the subsequent HTTP request.
- Invalid, expired, malformed, or already-used tokens go to the employer reset page with a clear error.
- Does not expose or use the Supabase service-role key for recovery verification.
- No database migration or new Railway environment variable is required.

## Supabase email template
Use the supplied `docs/SUPABASE-RESET-PASSWORD-TEMPLATE-v2.6.54.html` as the Supabase Authentication > Email Templates > Reset Password template. Both the button and fallback link use `{{ .TokenHash }}` and the branded `/auth/verify` route.

Do not activate this template until v2.6.54 is deployed and the branded route is live.

## Deploy
1. Deploy the v2.6.54 source to the existing Railway web service.
2. Keep existing environment variables unchanged. `SUPABASE_URL` and `SUPABASE_ANON_KEY` must already be configured.
3. Confirm `https://findjobafrica.com/auth/verify` is served by the deployed application.
4. In Supabase, replace only the Reset Password email template with the supplied HTML and save.
5. Request a fresh password reset from the employer login page and test the new email. Do not reuse old recovery links.

No cron-service code change is required for this feature.
