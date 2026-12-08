# FindJobAfrica v2.6.52: clean mobile rebuild and approved branding

This release is rebuilt from the user-provided `findjobafrica-v2.6.47-guided-alerts-employer-auth.zip`.

It deliberately does not use the broken v2.6.50 or v2.6.51 mobile packages as its base.

## Brand
- Uses the approved transparent FindJobAfrica logo (`findjobafrica-logo-transparent.webp`) in the main header and job-alert popup.
- Uses the same full logo in the employer portal brand area.
- Keeps the original site colours and desktop styling from v2.6.47.
- Adds the approved logo as a local asset and serves it with `image/webp`.

## Homepage-only job alerts
- The inline job-alert section is displayed only on `/`, above the footer.
- The popup is also restricted to `/`.
- Existing three-minute first-display delay and 24-hour popup cooldown are preserved.
- Popup and inline forms retain the original form IDs, submission handlers and preference field generator.
- No job title or keyword field is added.
- Country selection controls the available state/region options.
- Job categories remain limited to one through five selections.
- Frequency remains daily or weekly.
- Popup design uses the approved brand logo, an envelope/bell illustration, a centered form and a three-item benefits strip.
- The inline homepage alert section uses the same green-and-white visual system and centered form.

## Mobile layout
- Right-side navigation drawer with a dimmed backdrop, close button and Font Awesome icons.
- Drawer includes Post Job and a Start Hiring action at the bottom.
- Drawer closes after selecting a navigation link, tapping the backdrop or pressing Escape.
- Job titles and excerpts are more readable.
- Country and location filters sit side by side, with sorting on a separate full-width row.
- Advertisements use consistent two-column mobile cards and bounded image dimensions.
- Employer sign-in hides the duplicate welcome panel on mobile only.
- Create an employer account is emphasized.
- The existing desktop layout is retained from v2.6.47, apart from the approved logo and alert design.

## Existing functionality preserved
- Employer authentication, password reset and signup confirmation.
- Supabase Auth, Paystack, employer subscriptions and job posting entitlements.
- Existing job alerts backend, email delivery and unsubscribe flow.
- Job feeds, public job pages, CMS, ads, SEO and employer hiring workspace.
- Existing country/state/category data and footer Explore jobs controls.

## Deployment
1. Download and extract this ZIP.
2. Replace the repository files with the complete contents of this archive. Do not upload only the CSS file.
3. Commit and push to GitHub.
4. Allow Railway to redeploy.
5. Hard-refresh the browser or clear the site cache before checking the page.

No new Railway variables and no Supabase SQL migration are required.

## Verification performed
- 89 automated tests passed.
- `node --check` passed for `public/assets/app.js`, `server.mjs` and `cron.mjs`.
- Local HTTP smoke test returned 200 for the homepage, CSS, JavaScript and approved WebP logo.
- Verified response content types: `text/css`, `application/javascript` and `image/webp`.

The release has not been deployed to the live Railway service. Local HTTP tests verify file delivery and MIME types, not a visual browser test on a physical phone.
