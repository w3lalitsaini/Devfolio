# Release & Rollback Guide

## Deployment Order
1. Deploy `Devfolio-backend` to Render first (accepts `template1`–`template16` and additive schemas while remaining 100% compatible with old clients).
2. Run `node src/scripts/seedTemplates.js --dry-run` then `node src/scripts/seedTemplates.js` (idempotent).
3. Verify `/api/health`, `/api/ready`, and `/api/templates`.
4. Deploy `Devfolio` frontend to Vercel.
5. Verify raw HTML of `/p/:slug`, light/dark theme toggle, 16-template gallery, builder switching, and admin CMS tabs.

## Rollback
- **Frontend**: Revert Vercel deployment to previous `READY` production deployment in Vercel Dashboard (instant).
- **Backend**: Revert `Devfolio-backend` commit on `main` and redeploy; additive collections do not affect legacy `Portfolio`/`User`/`BillingRecord` schemas.
