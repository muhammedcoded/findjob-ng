# FindJobAfrica country scope and source plan (v2.6.26)

## Approved launch countries

FindJobAfrica currently exposes only these 16 markets in the homepage country picker:

1. Nigeria (NG) - existing FindJobAfrica database and MyJobMag integration
2. Ghana (GH) - Jobberman Ghana; MyJobMag Ghana
3. South Africa (ZA) - Careers24; PNet; SAYouth
4. Kenya (KE) - BrighterMonday Kenya; MyJobMag Kenya
5. Uganda (UG) - BrighterMonday Uganda
6. Tanzania (TZ) - BrighterMonday Tanzania
7. Rwanda (RW) - Job in Rwanda; Rwanda Development Board Kora Job Portal
8. Egypt (EG) - Wuzzuf
9. Morocco (MA) - Emploi.ma; ReKrute
10. Tunisia (TN) - Keejob; Tanitjobs
11. Ethiopia (ET) - Ethiojobs; GeezJobs
12. Zambia (ZM) - Go Zambia Jobs
13. Zimbabwe (ZW) - VacancyMail
14. Côte d'Ivoire (CI) - Emploi.ci
15. Cameroon (CM) - Emploi.cm
16. Senegal (SN) - Emploi Senegal

All other country options are intentionally excluded from the public picker and `/api/africa-jobs` allowlist in this release.

## Integration and licensing status

The recruitment websites above are source candidates supplied for the launch-market plan. A public website does not automatically provide an RSS feed, API, scraping permission, or a right to republish vacancy content. Before activating automated imports, obtain and record the provider's official feed/API documentation and commercial reuse permission. Do not scrape around access controls or republish content in breach of provider terms.

Nigeria remains on the existing FindJobAfrica/MyJobMag pipeline. The current YubHub country endpoint is not evidence of African feed coverage and must not be treated as a confirmed source for these markets. Keep non-Nigerian country tabs in a clear no-current-listings/coming-online state until a verified source adapter is configured and tested for that country.

## Suggested provider rollout

- Ghana: request Jobberman Ghana and MyJobMag Ghana feed/API or syndication access.
- South Africa: request Careers24 and PNet partner access; assess SAYouth's public-sector vacancy reuse terms.
- Kenya: request BrighterMonday and MyJobMag Kenya partner access.
- Uganda and Tanzania: request BrighterMonday country feeds/API access.
- Rwanda: request Job in Rwanda and Kora portal access/terms.
- Egypt: request Wuzzuf API/partner access.
- Morocco: request Emploi.ma and ReKrute access.
- Tunisia: request Keejob and Tanitjobs access.
- Ethiopia: request Ethiojobs and GeezJobs access.
- Zambia: request Go Zambia Jobs access.
- Zimbabwe: request VacancyMail access.
- Côte d'Ivoire: request Emploi.ci access.
- Cameroon: request Emploi.cm access.
- Senegal: request Emploi Senegal access.

## Required adapter behaviour

Each source integration must preserve the original vacancy URL, source attribution, country, location, posted/expiry dates and employer name. Normalize records, deduplicate by canonical URL/fingerprint, reject expired or unsafe links, and never fabricate vacancies. Add per-source enable/disable, last-fetch status, imported count and error reporting in the admin source manager before production activation.
