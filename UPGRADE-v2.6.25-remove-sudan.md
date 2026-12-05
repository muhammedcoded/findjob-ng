# FindJobAfrica.com v2.6.25: Remove Sudan

- Removed Sudan (SD) from the public country selector.
- Removed Sudan from the server-side country allowlist for `/api/africa-jobs`.
- Existing Nigerian jobs and all other country options are unchanged.
- No SQL migration required.

International feed availability is provider-dependent. The existing YubHub country endpoint must not be treated as a confirmed live feed for African countries without a successful response and permission to republish its listings.
