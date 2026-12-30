# Cloudflare deployment and D1 setup

## Repository contents
- Cloudflare Worker API: `worker.js`
- D1 schema and initial six students: `migrations/0001_initial.sql`
- Static assets and GitHub Actions deployment workflow

## Required GitHub Actions secrets
In **Settings → Secrets and variables → Actions → New repository secret**, add:

1. `D1_DATABASE_ID` — UUID from the D1 database details page.
2. `CLOUDFLARE_ACCOUNT_ID` — Cloudflare account ID.
3. `CLOUDFLARE_API_TOKEN` — token with Workers Scripts:Edit and D1:Edit permissions.
4. `TEACHER_PASSWORD` — a new strong teacher password.
5. `AUTH_SECRET` — a random secret of at least 32 characters.

The workflow inserts `D1_DATABASE_ID` into `wrangler.toml` at deployment time; the UUID is not committed to source control.

## Deploy
After all five secrets are configured, open **Actions → Deploy EduConnect Worker → Run workflow**, or push a commit to `main`. The workflow applies the D1 migration and deploys the Worker with static assets.

## Verify
- `/api/health` should return `{"ok":true,"database":true}`.
- `/api/public` should return active lessons and public statistics.

## Important
Creating a D1 database in the dashboard does not connect it automatically. The account ID, API token, database UUID, teacher password and signing secret must be configured as GitHub Actions secrets by the account owner. Never share API tokens or passwords in chat.

Browser-local data is retained as a local cache. Server persistence becomes active only after successful Worker deployment and authentication. Browser push notifications and WhatsApp automation are not included.
