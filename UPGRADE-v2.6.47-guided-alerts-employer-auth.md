# FindJobAfrica v2.6.47: Guided job alerts, employer password recovery and faster hiring workspace

## Job alerts
- Removed job-title and keyword fields from the popup, footer form, create-alert page and manage-alert page.
- New preference order: email, country, state/region, job categories, frequency.
- State/region choices update after a country is selected.
- Category selector supports one to five categories. A job matches when it belongs to any selected category.
- Frequency is daily or weekly.
- Existing `job_alerts` table is reused. The existing `category` text column stores selected category names separated by `|`; no SQL migration is required.
- Legacy alerts with an empty category or `All Jobs` remain compatible.

## Employer login and password reset
- Added Forgot password to employer login.
- Added a secure Supabase Auth recovery request and a FindJobAfrica employer password-reset page.
- Added server-side password update using the short-lived recovery access token.
- Redirect target: `https://findjobafrica.com/employer-reset-password`.
- Existing `SUPABASE_URL`, `SUPABASE_ANON_KEY` and `SITE_URL` Railway variables are reused. No new Railway variable is required for password recovery.
- Add `https://findjobafrica.com/employer-reset-password` to Supabase Auth URL Configuration allowed redirect URLs.

## FindJobAfrica branded Supabase Auth emails
Supabase Auth sends employer signup confirmation and password recovery emails. To show FindJobAfrica instead of the default Supabase identity, configure Resend as Supabase's custom SMTP provider:

- SMTP host: `smtp.resend.com`
- Port: `465` (SSL) or `587` (STARTTLS)
- Username: `resend`
- Password: the existing Resend API key
- Sender email: a verified address on `findjobafrica.com`, for example `alerts@findjobafrica.com`
- Sender name: `FindJobAfrica`

Configure this in Supabase Dashboard > Authentication > SMTP Settings, not as a new Railway variable. The Resend API key already used by the app can be used as the SMTP password. Confirm the domain is verified in Resend.

Suggested Supabase Auth email template subjects:
- Signup confirmation: `Confirm your FindJobAfrica account`
- Password recovery: `Reset your FindJobAfrica password`

Suggested branded confirmation template body:
```html
<h2>Welcome to FindJobAfrica</h2>
<p>Thanks for creating your employer account. Confirm your email address to activate sign-in.</p>
<p><a href="{{ .ConfirmationURL }}">Confirm my email address</a></p>
<p>If you did not create this account, you can ignore this message.</p>
```

Suggested branded password recovery template body:
```html
<h2>Reset your FindJobAfrica password</h2>
<p>We received a request to reset the password for your employer account.</p>
<p><a href="{{ .ConfirmationURL }}">Reset my password</a></p>
<p>If you did not request this change, you can ignore this message.</p>
```

Keep the Supabase template's `{{ .ConfirmationURL }}` link so Supabase can verify the one-time token and redirect securely.

## Employer workspace
- Removed the Talent Search / candidate search navigation item.
- Added Hiring Agent as a recruitment-support view built on the employer's existing applications, CV match scores, must-have requirement matches, shortlist state and waiting time.
- Added quick filters to open strong matches (80%+), must-have matches, applicants waiting 3+ days and shortlisted candidates.
- Hiring decisions remain with the employer. The Hiring Agent does not automatically reject or hire applicants.
- Cached employer profile and overview after the first dashboard load, avoiding repeated profile and overview API calls on every tab click.
- Parallelized application and job loading in the Hiring pipeline.

## Deployment
1. Replace the existing GitHub project files with this package and push the commit.
2. Railway deploys the new version.
3. No new SQL migration is required for these changes.
4. Keep existing Railway variables. In particular, keep `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `SITE_URL`, and `RESEND_API_KEY`.
5. In Supabase, set Site URL to `https://findjobafrica.com` and add `https://findjobafrica.com/employer-reset-password` to the allowed redirect URLs.
6. Configure Resend as custom SMTP in Supabase as described above. Railway environment variables alone cannot change the sender name used by Supabase Auth.

## Checks
- JavaScript syntax checks: passed.
- Automated test suite: 83 tests passed.
- Live Supabase, Resend SMTP, and Railway deployment have not been executed from this package build environment.
