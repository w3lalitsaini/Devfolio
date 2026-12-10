# Devfolio

React application for building a portfolio website or a resume and PDF. The workspace includes role-based portfolio and resume examples, four refreshed premium layouts, private drafts, public publishing, Cloudinary image uploads, account access by email OTP, and Razorpay checkout for the Base plan.

## Run locally

```sh
npm install
npm run dev
```

`Frontend/.env.local` can set `VITE_API_URL=http://localhost:5000` for local API development. Leave it blank when serving the frontend through Vercel; `vercel.json` proxies `/api/*` to the API origin and sends app routes to `index.html`.

## Build

```sh
npm run lint
npm run build
```

The API, MongoDB connection and provider setup instructions are in [the backend repository](https://github.com/w3lalitsaini/Devfolio-backend). Configure MongoDB, SMTP or Brevo, Cloudinary and Razorpay in the backend environment before enabling the corresponding live features.
