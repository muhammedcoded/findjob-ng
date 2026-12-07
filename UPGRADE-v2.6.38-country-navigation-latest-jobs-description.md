# v2.6.38 country navigation, latest imported jobs and description cleanup

## Changes
- Removed the homepage hero country-browse shortcut button.
- Refined hero and country-picker typography using the existing Raleway font.
- Removed the category panel chevron while retaining the menu icon.
- Ensured Browse Categories is populated for the selected country, with category links preserving that country.
- Changed newest-first ordering to use the job import/creation timestamp, so newly imported vacancies appear first even when the source's original posting date is older.
- Applied the same import-time ordering to non-Nigerian country listings.
- Preserved the visitor's listing URL in session storage so Back to jobs returns to the actual country/category listing after opening a vacancy.
- Removed empty list items and empty list containers from cleaned descriptions, preventing stray bullet points.
- Removed the extra additional-questions textarea from the employer job-posting form, leaving the job description editor as the single description input.

## Database
No database migration required.
