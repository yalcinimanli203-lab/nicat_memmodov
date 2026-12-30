# Cloudflare deployment and D1 setup

This repository now contains a D1-backed Worker API and static assets configuration.

## One-time Cloudflare setup

1. In Cloudflare Dashboard, open **Storage & databases → D1 SQL Database** and create a database named **educonnect-db**.
2. Open the database's **Console** and run the full SQL from `migrations/0001_initial.sql`.
3. Copy the database UUID and replace `REPLACE_WITH_YOUR_D1_DATABASE_ID` in `wrangler.toml`.
4. Create a Cloudflare API token with Workers Scripts:Edit, Workers Builds:Read, and D1:Edit permissions for the account.
5. In GitHub repository **Settings → Secrets and variables → Actions**, add:
   - `CLOUDFLARE_API_TOKEN`
   - `CLOUDFLARE_ACCOUNT_ID`
   - `TEACHER_PASSWORD` (choose a new strong password; do not reuse the old browser-side code)
   - `AUTH_SECRET` (long random secret, at least 32 characters)
6. In the Cloudflare dashboard, open the Worker **nicat-memmedov** and confirm the `workers.dev` subdomain is enabled if you want that URL.

## Automatic deployment

After the secrets and D1 UUID are configured, pushes to `main` run the GitHub Actions workflow. It applies D1 migrations remotely and deploys `worker.js` with the static site assets.

## API behavior

- `POST /api/login/teacher`: checks the teacher password stored as a Cloudflare secret and returns a signed 12-hour session token.
- `GET/PUT /api/state`: teacher-only read/write of the shared state in D1.
- `GET /api/public`: exposes only public lesson links and aggregate public statistics.
- `POST /api/parent/login`: validates the student's access code and returns that student's results and notes plus active lesson links.

## Important limitations

- D1 and Cloudflare secrets cannot be provisioned from this repository alone. The one-time Cloudflare database creation and GitHub Actions secrets above require an account owner action.
- Browser push notifications and automatic WhatsApp messages are not enabled by this release. The site can display shared lesson links after D1 is connected.
- Student access codes are bearer credentials. Share them only with the relevant family.
