# FindJobAfrica.com v2.6.22: Job Board + Employer Recruitment Portal + Applications + Resume Match

**Production-oriented application. External service behaviour still needs to be verified after deployment.** Public visitors search without sign-in. Supabase Auth is used for staff and employer accounts. The public website uses the green/white design and advertising columns. The staff area uses a separate full-width dashboard layout without public ad sidebars.

## What's included

- Public homepage with keyword search, 30 jobs per page, category filters and sorting. The public copy does not describe ordinary keyword search as an AI service.
- Job detail pages retain full formatted vacancy descriptions. Apply Now opens an extracted employer application URL or a simple `mailto:` link for email applications, without a prefilled subject or message. If no direct employer destination is available, the page does not redirect applicants to the source job board.
- MyJobMag Nigeria RSS importer that opens each original job page to extract the full description, job metadata and direct employer application email/link. Existing imported records are enriched by fingerprint instead of duplicated. Worldwide remote jobs are fetched from free public employer career feeds on Greenhouse, Lever and Ashby. No paid API key is required. The default employer boards are Canonical and Welo Global, and only fully remote jobs explicitly open Worldwide, Anywhere or Work from Anywhere are accepted.
- Admin dashboard: left-side navigation, full-width workspace, total job counts, Published / Pending Review / Draft / Rejected / Expired / Trash filters, recoverable trash, job moderation, advertising placements, automatic sidebar ad rotation, metrics, separate sidebar widgets, editor team, branding, header/footer menus, custom pages, blog, SEO and settings.
- Editor dashboard: pending/review/publish/reject jobs, create/edit pages and blog posts. Editors cannot alter sources, team, ads, site settings, or delete jobs/pages.
- CMS: public `/blog`, `/blog/post-slug`, `/about`, `/contact`, `/disclaimer`, `/privacy`, `/terms`, and newly created `/<slug>` pages; published-only API, server-rendered metadata and dynamic sitemap/robots.
- Responsive public and staff layouts. The staff dashboard uses a desktop left sidebar and compact mobile navigation. Job descriptions have a visual editor and HTML source mode. Imported source-site social/share controls and promotional fragments are stripped before display.
- Supabase database + Auth + image Storage; Docker for Railway, separate optional cron worker.

## 1. Supabase and SQL: do these before Railway

1. Create a new Supabase project at https://supabase.com/dashboard.
2. Open **SQL Editor** and run the entire contents of **`sql/schema.sql`**.
3. Then run the entire contents of **`sql/upgrade-v2.sql`**, **`sql/upgrade-v2.2-free-remote.sql`**, and **`sql/upgrade-v2.3-ads-metrics.sql`**, in that order. For an existing v2.2 deployment, run only the new v2.3 migration. These migrations preserve existing jobs and content.
4. Open **Authentication → Users → Add user**, create your own admin user (email and strong password), and copy its **user UUID**. There is **no default admin username/password** and no public admin registration.
5. In SQL Editor run, replacing both placeholders:
   ```sql
   insert into public.staff (user_id,email,role,active)
   values ('YOUR_REAL_AUTH_USER_UUID','your-email@example.com','admin',true)
   on conflict (user_id) do update set role='admin',active=true;
   ```
6. In Supabase Project Settings / API Keys obtain the **Project URL** and the server-only **service_role/secret key**. Do **not** expose the key in the browser or commit it to GitHub. Use a secret/service key with service_role privileges supported by your project.
7. Supabase Storage bucket `findjob-ads` is created by the v1 schema. It is public for uploaded images only; uploads require Admin authentication through the application server.
8. For additional Editors, create their account under Supabase Auth, then open Admin → Team and assign their UUID and role `editor`.

## 2. Deploy the website on Railway

1. Create a **new** GitHub repository for FindJobAfrica.com, separate from DownloadQ. Upload the project files. This release is deployed from the repository root (`/`). Set Railway **Root Directory** to `/` and use the root `Dockerfile`.
2. Create a Railway service connected to the new repo. Select **Dockerfile** builder, using `Dockerfile` inside the configured root.
3. Set Railway **Variables**:
   ```env
   SUPABASE_URL=https://YOUR_PROJECT.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVER_ONLY_SECRET
   SITE_URL=https://YOUR-RAILWAY-DOMAIN.up.railway.app
   SYNC_SECRET=YOUR_PRIVATE_RANDOM_SECRET
   SYNC_INTERVAL_MINUTES=180
   DISABLE_WEB_SCHEDULER=false
   REMOTE_GREENHOUSE_BOARDS=canonical
   REMOTE_LEVER_SITES=weloglobal
   ```
   `PORT` is supplied by Railway. For the production custom domain, set `SITE_URL=https://findjobafrica.com` only after Railway verifies the domain and HTTPS is active. Until then, use the Railway-generated URL. `SYNC_SECRET` is required if an external scheduler calls `/api/sync/cron`. The remote-feed variables are optional lists of public employer ATS board names. They do not require API keys or paid subscriptions. The defaults above fetch Canonical (Greenhouse) and Welo Global (Lever). You can add more comma-separated board names after checking that each employer publishes a public board on the relevant ATS.
4. Deploy. Check `https://YOUR_RAILWAY_DOMAIN/api/health`, then `/api/config` (which confirms database access). Visit `/staff` to sign in using the Supabase admin email and password.
5. Visit Admin → Sources, click **Fetch latest vacancies now**, review imported jobs under Jobs → Pending, then publish appropriate listings.
6. Add your custom domain in **Railway → Service → Settings → Networking**. Set `SITE_URL=https://findjobafrica.com` only after Railway verifies the custom domain and provisions HTTPS. DNS and domain approval are external steps.

## 3. Job fetching frequency and automation

- Default: **every 180 minutes (3 hours)**. In **Admin → Settings → Automatic Job Import**, change to **30, 60, 180, 360, 720 or 1440 minutes**, and set `auto_sync` true/false.
- **Admin → Sources → Fetch latest vacancies now** triggers a manual import immediately. MyJobMag and the free employer ATS remote feeds can be individually enabled/disabled and can use auto-publish if you explicitly approve the source. **Auto-publish is off by default.**
- An always-running web service with `DISABLE_WEB_SCHEDULER=false` checks whether an import is due every minute. It also checks shortly after startup. Only use this on **one** web replica: independent app instances may race and a service restart can shift timing.
- For more reliable Railway scheduling, create a **second Railway service from the same repository** called `findjob-cron` and configure its **Start Command** as `node cron.mjs`, plus **Settings → Cron Schedule:** `*/15 * * * *` (UTC). Copy the same Supabase environment variables to this worker. In the *website* service set `DISABLE_WEB_SCHEDULER=true`. The worker runs at most every 15 minutes, checks the interval saved in Supabase, performs an import only when due, then **exits**. Do not set Cron Schedule on the website's long-running `node server.mjs` service. Railway cron does not guarantee exact-minute execution; scheduled runs can be skipped when a previous process is still active.
- Imported items are checked for source eligibility and duplicate fingerprint, then assigned a category. This is heuristic classification, not a guarantee. Editors should confirm titles, company, category, applicability, expiration, and application link.
- MyJobMag: https://www.myjobmag.com/feeds/ . The importer uses the public Nigeria RSS feed, then fetches the linked public vacancy page to extract the full job content and the employer's application email or external URL. The public MyJobMag job pages are allowed by the current robots.txt rules, but confirm the feed and content redistribution terms before monetizing copied vacancy content. If a direct employer destination cannot be extracted, the job stays pending and Apply Now is not pointed at MyJobMag. Worldwide remote roles: FindJobAfrica.com reads public employer career feeds from Greenhouse, Lever and Ashby. These endpoints are published for employer job boards and do not require paid API credentials. Default boards are Canonical and Welo Global. A role is imported only when the employer listing explicitly says Worldwide, Anywhere, or Work from Anywhere, identifies the role as fully remote, and provides an employer-hosted job or application URL. Country-restricted roles and roles labelled only Remote without worldwide eligibility are skipped. No aggregator source credit is required because these records come directly from employer ATS boards.

## 4. Admin / Editor / authentication

- `/staff` is the login URL. The Admin password is the one you set in Supabase. No demo or hardcoded password.
- Staff login includes password visibility controls, forgot-password email recovery and a reset-password page. Add the exact Railway URL `https://YOUR-RAILWAY-DOMAIN.up.railway.app/staff/reset-password` to Supabase Authentication → URL Configuration → Redirect URLs. Replace the example with your actual Railway domain. Admin → Settings → Change Your Dashboard Password also changes your password through Supabase Auth.
- Admin controls jobs, sources, fetch schedule, adverts, AdSense publisher/slot configuration, footer/header Google snippets, brand, logo, Editor team, pages, blog and site metrics. The Metrics tab reports page views and employer Apply button clicks, including today's totals and selectable ranges. The Jobs screen supports selecting multiple records for bulk publishing and Admin-only bulk deletion. Bulk publishing is blocked when selected imported jobs do not have direct employer application destinations. Editor controls jobs and the content publishing workflow only.
- Supabase secrets are never sent to the browser. Public tables are protected by RLS and no direct anonymous grants. To improve security further before large-scale use, enable staff MFA, consider audit logs and rate limiting through a proxy/CDN.

## 5. Content Management System

- **Admin / Editor → Pages**: create/update pages. Enter title, slug (`about`, `faq`, `scholarships`, etc.), body (plain text, blank lines for paragraphs), summary, SEO title/description and `Draft`/`Published`. Published custom pages appear at `https://findjobafrica.com/<slug>`. Draft pages do not appear publicly. System routes (`staff`, `api`, `jobs`, `blog`, `assets`, `robots`, `sitemap`) are reserved.
- **Admin / Editor → Blog**: create/update articles the same way. Each appears at `/blog/<slug>`; the public index is `/blog`. Upload a featured image from the editor, then Save.
- **Admin → Settings → Branding**: upload Site Logo or Favicon, or paste a public HTTPS URL. Logo uploads are PNG/JPEG/WebP/GIF under 2 MB. Update site name, description, and email. Branding images use the same Supabase Storage bucket as adverts.
- **Header:** edit `header_links` as a JSON array of `{label,url}`. These become the top navigation menu. **Footer:** edit `footer_text` and `footer_links` from the dashboard. `footer_links` is a JSON array. Example:
  ```json
  [{"label":"About","url":"/about"},{"label":"Blog","url":"/blog"},{"label":"Contact","url":"/contact"}]
  ```
  Add the URLs of published custom pages to the list. The footer renders links without a full-page reload for internal navigation.
- **Search Console / Analytics:** set `google_site_verification` to the verification token only, and `ga_measurement_id` to a `G-...` ID. **AdSense** is configured separately in the Advertisements dashboard with `ca-pub-...` and the real slot IDs. You can also add certain Google script snippets through `header_code` or `footer_code`; only approved Google script hosts are allowed. Adding a snippet may still require a valid Google account/property.
- **SEO:** `/sitemap.xml` automatically includes published jobs, pages and blog articles; `/robots.txt` references the sitemap. `robots_extra` allows additional directives. There is no need to hand-write a sitemap. Job descriptions and CMS pages use a strict HTML allowlist for headings, paragraphs, lists and safe links.

## 6. Advertising

- Admin → Advertising: 4 left and 4 right sidebar slots, 3 in-content placements (top, middle and bottom), and one wide centered banner. Each slot supports a placeholder, uploaded banner with destination URL, AdSense slot ID, or a pasted standard Google AdSense snippet. Sidebar adverts rotate automatically when multiple enabled adverts are available. Set the rotation interval in the Advertising screen.
- **Admin → Widgets** manages regular left/right sidebar content independently from advertising: titles, descriptions, links, and visibility. Public sidebar placements remain separate from the full-width staff dashboard.
- Google AdSense approval, eligible content, privacy/cookie requirements and ad serving are determined by Google. Many ad placeholders do **not** guarantee ads will be shown or increase revenue. Do not artificially refresh or click ads.

## 7. Site metrics and sharing

- **Admin → Metrics** records page views and clicks on job application buttons. Date ranges include today, yesterday, 3 days, 7 days, 14 days, 30 days, 12 months and all time. Reporting uses Nigeria time (WAT). These are aggregate first-party event counts, not unique-person counts.
- Job details, blog articles and CMS pages include WhatsApp, Facebook, X, LinkedIn and copy-link sharing.
- The sitemap at `/sitemap.xml` includes published jobs, pages and blog posts. `/robots.txt` references it. Submit the sitemap URL in Google Search Console after deployment.
- Published CMS pages and the blog use a full-width content layout. Admin → Pages and Admin → Blog let authorized staff create, edit, publish, unpublish and delete content.
- Configure the CV AI Writer destination and button label in Admin → Settings → Branding & Contact. When configured, a CV AI Writer link appears in the main navigation.


## 9. FindJobAfrica.com domain and brand release (v2.6.22)

- The deployable application is at the repository root. Set Railway Root Directory to `/` and use the root `Dockerfile`.
- After Railway verifies `findjobafrica.com` and HTTPS is active, set `SITE_URL=https://findjobafrica.com`. Do not change this before the custom domain is connected.
- Run `sql/upgrade-v2.6.22-findjobafrica-brand.sql` once in Supabase SQL Editor. It updates legacy default site branding and old seeded CMS copy while preserving job, employer, payment, application, staff and advertising records.
- In Supabase Authentication → URL Configuration, set Site URL to `https://findjobafrica.com` and add `https://findjobafrica.com/**` plus the explicit callback routes used by the application (including `/login`, `/employersignup`, `/employer-dashboard` and `/staff/reset-password`). Keep the Railway callback URLs temporarily during rollout if the old deployment still receives auth traffic.
- Update Paystack callback and webhook endpoints to the new domain. Test a real low-value transaction or Paystack test-mode transaction and webhook signature before retiring old URLs.
- Create and test `hello@findjobafrica.com`, `jobs@findjobafrica.com`, `ads@findjobafrica.com`, `privacy@findjobafrica.com` and `safety@findjobafrica.com` mailboxes or aliases before relying on them. DNS/domain setup does not create email service automatically.
- Keep `findjob.ng` active and configure a permanent 301 redirect to `https://findjobafrica.com` only after the new domain, login confirmation, password reset, payment callback, webhook, sitemap and email addresses are verified.
- Submit `https://findjobafrica.com/sitemap.xml` in Google Search Console and add the new domain property.

## 10. Test and troubleshooting

```bash
npm test
npm start
# open http://localhost:3000
```

Without Supabase credentials, `/api/health` responds but `/api/jobs`, `/api/config`, staff and CMS endpoints will show a clear setup error. That is expected. No test creates a default account or fake published job data.

Before production launch manually verify: actual Admin and Editor sign-in; real RSS import, categorization and live job Apply links; banner image upload; page/blog save and public rendering; custom logo; dynamic sitemap; mobile display on physical phones; Google verification/analytics/ad serving in the browser. All require real external services and are not proven merely by passing local tests. The test suite validates MyJobMag HTML extraction using a fixture, not a live MyJobMag fetch. Verify real source imports and employer links in Railway before publishing.

## File guide

- `server.mjs`: HTTP, public jobs, CMS, sitemap, protected dashboard API.
- `cms.mjs`: settings validation, content validation and scheduling check.
- `sources.mjs`: MyJobMag detail-page enrichment, free Greenhouse / Lever / Ashby employer remote feeds, deduplication and classification.
- `cron.mjs`: short-lived Railway scheduled worker.
- `sql/schema.sql` then `sql/upgrade-v2.sql`: schema and v2 migration.
- `public/index.html`, `public/assets/app.js`, `public/assets/style.css`: browser UI.
- `tests`: automated checks.


## v2.4.0 update

Run `sql/upgrade-v2.4-admin-repair.sql` in Supabase SQL Editor after deploying v2.4.0. It repairs the ad inventory and storage bucket, installs metrics support, and enables recoverable Trash for jobs. The admin dashboard now has a left navigation sidebar, job status counts, mobile layouts, and a visual/HTML job-description editor. Use the Jobs tab's **Clean imported descriptions** action once to repair existing MyJobMag records and extract employer application destinations where the source includes them.


## v2.5.0 employer, advertising and navigation update

Run `sql/upgrade-v2.5-employers-navigation-ads.sql` in Supabase SQL Editor after the v2.4 migration. It adds employer accounts, wallets, Paystack payment records, Unlimited subscriptions, candidate search credits, employer-owned jobs, flexible ad formats/placements, and navigation settings. The migration is idempotent.

### New Railway variables

Keep all existing variables. Add:

- `SUPABASE_ANON_KEY`: Supabase project's publishable/anon key. It is used by employer signup and sign-in. Keep `SUPABASE_SERVICE_ROLE_KEY` private and unchanged.
- `PAYSTACK_SECRET_KEY`: Paystack secret key. Use the test secret key while testing and the live secret key only when ready to accept real payments.
- `PAYSTACK_WEBHOOK_SECRET`: Set this to the same Paystack secret key. Paystack signs webhook requests with the API secret key.

No Paystack public key is needed because transaction initialization and verification happen on the server. Do not put Paystack secret keys or Supabase service-role keys in GitHub or browser code.

### Paystack webhook

In the Paystack dashboard, configure this webhook URL:

`https://YOUR-RAILWAY-DOMAIN/api/payments/paystack/webhook`

The server validates the `x-paystack-signature`, independently verifies successful transactions with Paystack, checks amount/currency/employer email, and settles each reference only once. The employer checkout returns to `/employer` after payment. Use Paystack test mode first.

### Employer plans

- Pay as you go: ₦5,500 per job credit. Employers fund a wallet and one credit is deducted when they submit a job.
- Unlimited: ₦50,500 per month. The default longer-term discounts are 5% for 3 months, 10% for 6 months, and 15% for 12 months. Admins can change these percentages in Admin → Settings → Employer Plan Discounts. Durations from 1 to 12 months are available.
- Each employer job is submitted to Admin review. When approved, the listing receives a 3-month expiry unless the employer chose a custom deadline, and a 3-week featured period.
- Unlimited subscriptions include 10 candidate search credits. The candidate search reads only opt-in rows in `candidate_profiles`. This release adds the directory table and employer search UI, but it does not yet include a public candidate registration/CV upload flow, so the directory will remain empty until candidate profiles are added through a future candidate onboarding flow or by an authorized back-office process.

### Employer authentication

Employer registration uses Supabase Auth. Configure the Supabase Auth Site URL to the Railway URL and ensure that URL is allowed for redirects. If email confirmation is enabled, employers must confirm their email before signing in.

### Advertising and navigation

Admin → Advertising now supports dynamically adding left and right sidebar placements, removing custom sidebar placements, display sizes (leaderboard, rectangles, square, skyscraper, wide skyscraper, mobile banner and responsive), and page targeting. In-content placements are rendered on job details and articles. Admin → Settings includes drag-and-drop header/footer menu builders, up/down controls, and custom head/body code fields. The public `/advertise` page explains display banners, sponsored job listings, and content/employer-brand partnerships, with `ads@findjobafrica.com` as the contact address.

### Verification limits

The local test suite covers application logic and syntax. Live Supabase Auth, Paystack test transactions/webhooks, employer account email confirmation, actual ad delivery and candidate directory data must be tested after the new migration and Railway variables are configured. Do not accept live payments until Paystack test-mode checkout and webhook settlement have both been confirmed.

### Employer promotion and candidate directory notes

Featured employer listings are automatically prioritised in FindJobAfrica.com job feeds for the configured featured period. Email, partner-site and social promotion are operationally coordinated by the FindJobAfrica.com team and are not automatically sent by the application in this release. Candidate search credits are tracked and charged only when searchable opt-in profiles are returned. A public candidate signup/CV onboarding flow is a separate next step; the candidate directory will be empty until profiles are added.


## v2.6 employer recruitment portal

Employer pages are `/become-an-employer` (plans), `/employersignup` (registration), `/login` (employer login), and `/employer-dashboard` (private workspace). Employers can choose an internal FindJobAfrica.com application form or an external email/application URL for each vacancy. Internal applications are stored in a private Supabase table, CV files are stored in the private `findjob-private` bucket, and employers can download CVs and export application details to XLSX. Resume match scores are keyword-overlap assistance only and must not be used as an automated hiring decision.

Run `sql/upgrade-v2.6-employer-applications.sql` after the earlier migrations. Enable Supabase email confirmations and allow the `/login?confirmed=1` redirect. Add `SUPABASE_ANON_KEY`, `PAYSTACK_SECRET_KEY`, and optionally `PAYSTACK_WEBHOOK_SECRET` in Railway. Configure the Paystack webhook at `/api/payments/paystack/webhook`. Test Paystack in test mode before switching to live credentials.


## v2.6.1 upgrade

Run `sql/upgrade-v2.6.1-employer-approval.sql` once in Supabase SQL Editor after the v2.6 migration. This adds the `pending` employer approval state and initializes Facebook integration setting placeholders. Employer registrations require email confirmation and remain pending until an admin approves them from Admin Dashboard → All Users. Admins can create staff or employer accounts from All Users.

The Facebook posting worker is not enabled by this release. Configure Meta Page permissions and a secure server-side posting integration before enabling automated publishing. Never put a Page Access Token in public site settings or browser code.


## v2.6.4 employer pricing selector fix

The public Become an Employer page now has a visible Unlimited subscription selector for Monthly (₦50,500) and Yearly (₦550,000). The displayed price and signup button update when the employer changes the term, and the selected term is preselected on the employer registration form. Static asset cache versions were bumped so browsers load the updated interface.


## v2.6.7 Employer subscription access
See `UPGRADE-v2.6.7-subscription-dashboard.md`. Run `sql/upgrade-v2.6.7-subscription-access.sql` once in Supabase SQL Editor after deploying. This removes manual employer account approval as a prerequisite. Email confirmation is still required, and payment entitlement controls access to employer hiring tools.


## v2.6.27 approved country markets

The public country selector is intentionally limited to 16 launch markets. See `AFRICA-JOB-SOURCES-PLAN.md` for the country/source shortlist and feed licensing status.


## African job feed imports (v2.6.27)
See `UPGRADE-v2.6.27-africa-job-feeds.md` for the Supabase migration, country-specific Railway feed variables, editorial review workflow and source-permission requirements. African partner feeds are opt-in and are not live until valid provider feed URLs are configured.


## African job import coverage (v2.6.32)

The scheduled MyJobMag importer now reads the Nigeria, Ghana, Kenya and South Africa editions. Ghana, Kenya and South Africa feed pages are listed by MyJobMag. Optional direct-feed overrides are available as `MYJOBMAG_GH_FEED_URL`, `MYJOBMAG_KE_FEED_URL` and `MYJOBMAG_ZA_FEED_URL` in Railway. South Africa also has a Jobiba XML feed fallback when the African RSS source is enabled. All imported jobs retain their source and country code and enter admin review.

For Uganda, Tanzania, Rwanda, Egypt, Morocco, Tunisia, Ethiopia, Zambia, Zimbabwe, Côte d'Ivoire, Cameroon and Senegal, configure provider-approved feed URLs using `AFRICA_<ISO_CODE>_RSS_URLS`. The importer accepts comma-separated HTTPS RSS, Atom or JSON Feed URLs. A job-board homepage is not a feed. Obtain commercial republication permission before adding a provider.


## v2.6.34 additional African feed

The African RSS importer now checks Jobiba's free worldwide XML feed and imports only records whose location explicitly names Tanzania, Rwanda, Egypt, Tunisia, Ethiopia or Zimbabwe. It follows Jobiba's Atom pagination link for up to six pages per scheduled run, keeps Jobiba IDs namespaced, and adds Jobiba attribution to imported job details. Jobiba application destinations remain Jobiba-hosted and must be reviewed before publication. The feed is documented as free for listing jobs on your site: https://jobiba.com/job-feeds.

Jobwatch and YubHub are not configured as import sources: their published terms do not provide clear permission for FindJobAfrica to republish their listings without further written approval.


## v2.6.35 country source controls

Run `sql/upgrade-v2.6.35-country-source-manager.sql` once in Supabase SQL Editor before deploying this release. It adds individual source records for the 16 approved countries and adds `feed_url`, `source_country`, and `source_code` to the `sources` table.

Admin → Job Sources now provides one independent RSS/Atom/JSON URL, enable toggle, automatic-publishing toggle, fetch status, and manual fetch button for each country. Save a valid provider feed URL and enable the country source before using its individual Fetch button. Empty feed URLs are intentionally left blank rather than populated with guessed endpoints.

Country feeds automatically publish records only when the feed contains a valid application destination. Records without a valid application URL are skipped instead of being placed in Pending Review. Worldwide remote ATS jobs remain restricted to roles that explicitly accept worldwide applicants and provide an employer-hosted application URL.

Staff login now returns a clear 401 credential warning for incorrect username/email or password instead of surfacing a generic server error. Country listings include a Back to country selection control and the homepage hero includes a Browse jobs by country link.


## v2.6.36 description cleanup and multi-feed country sources

- The country selection heading now uses the lighter Raleway font at medium weight. The extra “Browse all 16 countries” button inside the country chooser has been removed; the existing hero shortcut remains.
- Imported job descriptions are cleaned of malformed `class="read-sub-top">` fragments and repeated `>` markers. The same repair runs in the public detail renderer for already-stored jobs.
- Each country's Admin feed field accepts up to five authorised HTTPS RSS, Atom or JSON feed URLs, one per line (commas and semicolons are also accepted). The importer tries each configured feed and combines the valid vacancies, while retaining country-specific source identity and duplicate checks.
- No new SQL migration is required if `upgrade-v2.6.35-country-source-manager.sql` has already been applied. That migration is still required once if the 16 individual country source records do not exist.
- A blank country feed field is intentional when no authorised provider feed has been confirmed. Add the provider's actual feed URL in Admin when available; do not paste the job-board homepage unless it is itself a feed endpoint.

## v2.6.37 job-feed and listing reliability fixes

- Fixes country feed parsing when Admin stores multiple RSS/Atom/JSON URLs on separate lines. Previously, the adapter validated the entire multiline string as one URL before splitting it, causing configured multi-feed sources to fail.
- Country feed fetches now follow up to four safe HTTPS redirects, avoiding failures from providers that redirect their canonical feed URL.
- JSON feed mapping now recognises employer/company, location, application URL, common posted-date fields and nested `data.jobs` / `data.items` arrays.
- City-only locations from a country-specific feed are stored with the country name appended, keeping country and location display clear.
- Job descriptions are decoded repeatedly when sources double-escape HTML, and malformed orphaned `id`/`class` fragments and scraped share controls are removed.
- The one-time Admin imported-job cleanup action now includes all 16 country-specific feed sources, not only MyJobMag and the shared Africa feed.
- Nigeria and other country listings now sort newest published/imported records first with a `created_at` tie-breaker. Featured jobs no longer displace newer vacancies in the default newest-first sort.
- Job detail Back to jobs returns to the originating country/listing URL rather than always sending visitors to the country chooser.
- Removed the public partner-feed attribution paragraph from country listing pages and removed provider credit paragraphs from job details as requested. Provider source links remain stored internally for Admin and application routing.
- Employer plan display prices now replace the displayed NGN figure with an estimated currency based on the visitor's IP country. Paystack checkout and all billing records remain in NGN. The UI clearly notes that checkout is charged in NGN.
- No database migration is required for v2.6.37. Existing v2.6.35 country source manager migration remains required if it has not already been applied.


## Latest release: v2.6.39

See `UPGRADE-v2.6.39-employer-country-responsive.md` for employer navigation, active plan display, responsive layout and country-based pricing behavior. No new SQL migration is required.

## Latest release: v2.6.40
See `UPGRADE-v2.6.40-employer-landing-fast-render.md` for the `/become-an-employer` fast-render fix. No SQL migration is required.


## Latest release: v2.6.41
The `/become-an-employer` pricing page now remains in NGN and skips all IP geolocation, FX-rate requests, pricing-country preference lookups, and local-price mutation observers. This prevents third-party country/currency services from affecting employer plan pricing page loading. No SQL migration is required.


## 10. v2.6.45 Job Alerts & Hiring Workspace

### Supabase migration

After deploying the v2.6.43 database migrations, run `sql/upgrade-v2.6.45-job-alerts-hiring-workspace.sql` once in the Supabase SQL Editor. It adds hiring pipeline metadata, interview scheduling, candidate job-alert subscriptions and email delivery logs. It does not drop or rewrite existing employers, jobs, applications, payments, wallet balances or subscriptions.

### Resend email configuration

Add these Railway Variables:

```
RESEND_API_KEY=re_your_resend_api_key
RESEND_FROM_EMAIL=FindJobAfrica <alerts@findjobafrica.com>
```

Verify the sending domain in Resend and use a sender address on that verified domain. `RESEND_FROM_EMAIL` is optional if the default sender is configured in Resend. Job alert signups send a confirmation/management email. Matching published jobs are sent as daily or weekly digests. Delivery attempts are logged for the Admin dashboard.

### Candidate job alerts

Candidates can visit `/job-alerts`, set keywords, country, category, location and daily/weekly delivery, and manage or unsubscribe through the private management link in their email. Alerts match published vacancies in the selected country plus roles explicitly marked global. Expired jobs are excluded.

### Employer hiring workspace

The employer dashboard now includes **Hiring** and **Interviews**. New applications enter the New stage. Employers can move candidates through Screening, Interview, Offer and Hired, reject candidates, shortlist/unshortlist, add private recruiter notes, review CV availability and match scores, compare job-specific must-have requirements, and schedule interviews. Interview records are scoped to the employer account. Candidates receive an interview email when Resend is configured. Existing Applications, CV downloads and exports remain available.

When creating a vacancy, employers can optionally add must-have requirements, one per line. Candidate matches are computed from submitted CV text and application details. The match indicator is an assistive keyword check, not a qualification verification or automatic hiring decision.

### Scheduled delivery

The existing Railway cron worker (`node cron.mjs`) now also checks due job-alert digests after its job-source sync check. Keep the cron worker on a schedule such as `*/15 * * * *` and provide the same Supabase variables plus the Resend variables. The website service should continue using `node server.mjs`. Admin can view delivery logs and trigger a manual check under **Admin → Email Alerts**.


## v2.6.45 visible job-alert and employer workspace UI

This release makes the job-alert features visible in the public interface and expands employer navigation:

- Adds a responsive job-alert subscription section to the site footer.
- Adds a promotional job-alert popup that appears after three minutes, then suppresses itself for 24 hours after display or dismissal.
- Footer and popup subscriptions use the existing `/api/job-alerts` endpoint and existing Resend confirmation flow.
- Adds visible employer navigation for Inbox, Hiring, Offers and Talent Search. Offers filters the hiring pipeline to candidates in the Offer stage. Talent Search uses the existing candidate search API and its credit controls.
- Adds responsive styling for the new footer, popup and candidate search form.

No new database migration is introduced in v2.6.45. The v2.6.44 job-alert and hiring-workspace migration remains required if it has not already been applied.


## v2.6.47 update
See `UPGRADE-v2.6.47-guided-alerts-employer-auth.md` for the guided job-alert form, employer password recovery, branded Supabase Auth SMTP configuration, Hiring Agent workspace and dashboard performance updates.

## v2.6.49 update
See `UPGRADE-v2.6.49-homepage-job-alert-design.md` for the homepage-only job-alert redesign, matching popup, transparent FindJobAfrica logo, and preserved three-minute display delay with 24-hour cooldown. This release does not change dashboards, authentication, payments, job feeds, or database schema.
