# NTSA Kenya Services

An independent Kenyan transport-services assistance portal. This project is not affiliated with, endorsed by, or operated by the National Transport and Safety Authority (NTSA) or the Government of Kenya.

## Current features
- Email/password account registration and sign-in
- Applicant dashboard and service request tracking
- Personal vehicle records
- Inspection appointment requests (not official slot reservations)
- Admin review and status updates
- Responsive installable PWA shell

## Supabase
The frontend uses the dedicated Supabase project configured in `src/supabase.js`. The browser uses only the project's publishable key. Never put a service-role or secret key in browser code.

The database uses row-level security. New accounts are applicants by default. Do not expose admin role assignment in the public app; promote trusted administrators securely from the Supabase dashboard/SQL editor.

## Run locally
```sh
npm install
npm run dev
```

## Deploy
A GitHub Actions workflow builds the app and deploys it to GitHub Pages on pushes to `main`. In repository Settings → Pages, select **GitHub Actions** as the build and deployment source if it is not already selected.

## Important
This app records requests for independent assistance only. It does not submit transactions to NTSA, issue licences/logbooks/certificates, verify government records, accept statutory fees, or guarantee inspection appointments. Add official integrations only with written authorisation and documented APIs.