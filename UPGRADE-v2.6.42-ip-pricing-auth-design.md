# Upgrade v2.6.42: IP pricing and authentication page redesign

## Changes
- Restored IP-based country detection for price display only.
- On `/become-an-employer`, IP lookup and FX lookup run asynchronously; the page renders immediately in NGN and updates to an estimated local currency when data is available.
- The employer pricing page ignores manually selected job-country preferences. IP detection does not change job listings, site content, or the selected job country.
- Paystack checkout and billing records remain in NGN.
- Redesigned the employer sign-in and registration experience with a branded information panel on the left and the form on the right.
- Redesigned the staff sign-in page with a matching two-panel layout, clearer access messaging, improved form controls, and responsive mobile layout.
- No database migration required.

## Verification
Run `npm test`. All existing tests should pass. Test the login pages and pricing display in Railway after deployment.
