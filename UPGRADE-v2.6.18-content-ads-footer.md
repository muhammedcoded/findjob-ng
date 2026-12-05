# Findjob.ng v2.6.18 update

- Fixed advertising placement deletion by wiring the existing delete control to the DELETE endpoint with confirmation and refresh.
- Added `pages` as an advertising page target for About, Contact, Privacy, Terms and Disclaimer pages.
- Added fallback About, Contact, Privacy Policy, Terms of Use and Job Safety content when the corresponding CMS page is not published, with inline ad placement support. Published CMS content remains authoritative.
- Added inline advertising in the middle of longer job listing result sets.
- Added collapsible Browse Categories control.
- Improved footer company description.
- Corrected pricing card CTA text contrast to white on green.
- Removed the legacy “Back to Home / Signup and complete your profile” fragments from imported job descriptions.

No database migration required. The existing `ads.page_target` text field accepts the new `pages` value.
