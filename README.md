# Devfolio

Devfolio is a React portfolio editor with a Node.js, Express, and MongoDB API for accounts and saved drafts.

## Frontend

Requires Node.js 20 or newer.

```sh
npm install
npm run dev
```

The Vite client calls the same origin at `/api` by default. Vercel rewrites `/api/*` to the Render API so browser sessions remain first-party, and sends client-side routes back to `index.html`. For local API development, copy `.env.example` to `.env.local` and set `VITE_API_URL=http://localhost:5000`.

## API

See the [Devfolio backend repository](https://github.com/w3lalitsaini/Devfolio-backend) for local setup, API routes, environment variables, and Render deployment instructions. Deploy that repository and set `VITE_API_URL` to its HTTPS URL in the frontend deployment environment.

## Current product scope

Accounts, saved portfolios, four starter layouts, and PDF export are included. Payment processing, email verification/recovery, and hosted public portfolio URLs are not connected yet and are not advertised as available features.
