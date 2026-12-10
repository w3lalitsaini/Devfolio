# Devfolio

React application for building a portfolio website or a resume and PDF. The workspace includes 12 portfolio examples, 8 resume examples, private drafts, public publishing, Cloudinary image uploads, account access by email OTP, and Stripe subscription management.

## Run locally

```sh
npm install
npm run dev
```

`Frontend/.env.local` contains `VITE_API_URL=http://localhost:5000` for local API development. Leave it blank when serving the frontend through Vercel; `vercel.json` sends `/api/*` to the Render backend and sends app routes to `index.html`.

## Build

```sh
npm run lint
npm run build
```

The API, MongoDB connection and provider setup instructions are in [the backend repository](https://github.com/w3lalitsaini/Devfolio-backend). Configure MongoDB, Brevo SMTP, Cloudinary and Stripe in the backend environment before enabling the corresponding live features.
