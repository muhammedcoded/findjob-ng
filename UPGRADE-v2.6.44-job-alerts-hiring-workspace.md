# FindJobAfrica v2.6.44: Job Alerts & Hiring Workspace

## Candidate job alerts
- Public `/job-alerts` subscription and private manage/unsubscribe links.
- Keyword, country, category and location matching.
- Daily and weekly digest schedules.
- Resend confirmation and digest emails.
- Sent, failed and skipped delivery history with Admin reporting and retry for failed alert digests.

## Employer hiring workspace
- Candidate Kanban pipeline: New, Screening, Interview, Offer and Hired, plus Rejected.
- Job-specific must-have requirements and per-candidate match indicators.
- Filters for candidates meeting every must-have, waiting at least three days, CV availability and shortlists.
- Shortlist controls and private recruiter notes.
- Interview scheduling, duration, meeting link, type, notes and status tracking.

## Preserved
- Existing employer and candidate application records.
- Existing Supabase Auth and private CV storage.
- Paystack, wallet credits, Unlimited subscriptions and job posting entitlements.
- Existing job feeds, content management, ads, SEO and public marketplace.

## Database
Run `sql/upgrade-v2.6.44-job-alerts-hiring-workspace.sql` once in Supabase SQL Editor.

## Railway environment
Add `RESEND_API_KEY` and optionally `RESEND_FROM_EMAIL`. Verify the sender domain in Resend. Ensure the Railway cron worker runs `node cron.mjs` on a schedule, e.g. `*/15 * * * *`.

## Tests
Run `npm test` with Node.js 22 or newer.
