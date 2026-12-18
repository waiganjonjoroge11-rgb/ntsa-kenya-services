# NTSA Kenya Services

An independent Kenyan transport-services assistance portal. This project is not affiliated with, endorsed by, or operated by the National Transport and Safety Authority (NTSA) or the Government of Kenya.

## Current features
- Email/password account registration and sign-in
- Applicant dashboard and service request tracking
- Personal vehicle records
- Inspection appointment requests (not official slot reservations)
- Admin review and status updates
- Responsive installable PWA shell
- Android APK build through GitHub Actions

## Supabase
The frontend uses the dedicated Supabase project configured in `src/supabase.js`. The browser uses only the project's publishable key. Never put a service-role or secret key in browser code.

The database uses row-level security. New accounts are applicants by default. Account roles are protected against self-promotion; administrators must be provisioned by the project owner after the intended admin account has registered and verified its email.

To promote the confirmed administrator account, run this in the Supabase SQL Editor after replacing the email with the exact account email:
```sql
update public.profiles p
set role = 'admin'
from auth.users u
where u.id = p.id
  and lower(u.email) = lower('YOUR_CONFIRMED_ADMIN_EMAIL')
  and u.email_confirmed_at is not null;
```

## Run locally
```sh
npm install
npm run dev
```

## Deploy
GitHub Pages is configured to publish the repository's `main` branch root. The `.github/workflows/deploy.yml` workflow builds the Vite application and publishes the compiled `index.html`, assets, manifest and service worker into that root. GitHub Pages then publishes the compiled site. The workflow also checks dependency advisories and commits the generated lockfile for repeatable installs.

The `.github/workflows/android.yml` workflow builds a debug APK using relative asset paths and uploads it as a GitHub Actions artifact.

## Important
This app records requests for independent assistance only. It does not submit transactions to NTSA, issue licences/logbooks/certificates, verify government records, accept statutory fees, or guarantee inspection appointments. Add official integrations only with written authorisation and documented APIs.
