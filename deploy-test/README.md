# deploy-test

Minimal Express app used to learn Coolify's self-serve deployment API
and to test multi-tenant resource isolation.

## Endpoints
- `/`        landing page (shows hostname + time)
- `/health`  health check (returns JSON)
- `/stress`  intentionally consumes RAM — used to test whether one app
             can affect other apps on the same server (isolation test)

## Run locally
npm install
npm start
