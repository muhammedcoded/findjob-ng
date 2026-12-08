# FindJobAfrica v2.6.51 - Mobile layout repair

Built directly from the supplied v2.6.49 source ZIP. This package does not include the earlier v2.6.50 mobile CSS patch.

## Changes included

### Brand logo
- Uses the approved transparent `findjobafrica-logo-transparent.webp` as the main header logo.
- Uses the same full logo in the employer portal introduction.
- Keeps the smaller mark available as the favicon only.
- Corrected static asset MIME handling so `.webp` is served as `image/webp`. The earlier server response fallback incorrectly returned HTML for WebP images, which could prevent the logo from displaying.

### Mobile navigation
- Adds a right-side slide-out drawer with backdrop.
- Adds Font Awesome icons, larger labels, a Post Job link and a Start hiring action at the bottom.
- Adds a close control inside the drawer.
- Closes after selecting a navigation link, tapping the backdrop or pressing Escape.
- Preserves existing desktop navigation and routes.

### Job listing and filters
- Increases mobile job title and excerpt readability.
- Uses a two-column country and location filter row with sorting on a separate full-width row.
- Keeps job card content within the viewport and positions View & Apply consistently.

### Advertisements
- Uses consistent two-column mobile ad placement cards.
- Constrains placeholder dimensions and image height.
- Uses `object-fit: contain` to avoid cropping banner creative.
- Leaves ad configuration and rotation logic unchanged.

### Employer sign-in
- Hides the duplicate welcome/marketing intro on mobile sign-in only.
- Gives the sign-in form more usable width and spacing.
- Emphasizes the Create an employer account link.
- Keeps the desktop sign-in layout and authentication flow unchanged.

## Not changed
- Homepage job-alert content, popup timing and cooldown.
- Employer and candidate dashboard functionality.
- Supabase schema, authentication endpoints, Paystack, subscriptions and job ingestion.
- Existing desktop page layout, except the approved full logo in the site header.

## Deployment
1. Extract this ZIP.
2. Replace the existing repository files with the contents.
3. Commit and push to GitHub.
4. Wait for Railway to deploy.
5. Test the homepage, latest jobs, ad placements, mobile navigation and employer login on a real phone.

No Supabase migration or new Railway environment variables are required.

## Verification
- Node syntax checks passed for `app.js`, `server.mjs` and `cron.mjs`.
- Automated tests: 92 passed, 0 failed.
- Local server smoke test returned HTTP 200 for the homepage, stylesheet, application JavaScript and transparent logo.
- Logo response MIME type verified as `image/webp`.

This package has not been deployed to the live Railway service. The local smoke test verifies asset delivery and server responses, not a full visual test in iOS Safari or Android Chrome.
