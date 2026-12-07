# FindJobAfrica v2.6.41: Employer pricing page country selector removal

- Employer pricing at `/become-an-employer` stays in Nigerian naira (NGN).
- The page no longer performs IP geolocation or foreign-exchange requests.
- The page no longer reads the saved manual pricing-country preference or observes pricing DOM changes for currency conversion.
- Other pages retain the existing local-price display behaviour.
- No SQL migration or Railway environment variable change is required.

Deploy the complete project source.
