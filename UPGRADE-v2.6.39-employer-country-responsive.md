# FindJobAfrica v2.6.39: Employer workspace and responsive country browsing

## Changes

- Removed Candidate Search from the employer workspace navigation. Legacy sessions that still reference the old `candidates` view are redirected to Overview.
- Added a current-plan summary to Plans & Billing, showing the active Unlimited Monthly/Yearly subscription, expiry and remaining days, or Pay as you go credit balance/status.
- Updated employer portal branding to FindJobAfrica.com.
- Improved responsive behavior for public sidebars, advertising placements, country/job feed controls, job cards, pagination, employer navigation, tables and billing cards on tablet and mobile screens.
- IP geolocation is used only to select the default display currency for prices. It does not automatically change the selected job country or other site content.
- Manually selecting a country in the job feed updates the pricing display preference only, while the country selector continues to filter vacancies for the chosen country. Checkout and Paystack charges remain in NGN.

## Database

No database migration is required.

## Deployment

Replace the previous project files with this release and deploy normally. The browser asset version is updated to force a fresh CSS and JavaScript download.
