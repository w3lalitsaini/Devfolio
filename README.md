# Devfolio

React application for building a portfolio website or a resume and PDF. The workspace includes role-based portfolio and resume examples, four refreshed premium layouts, private drafts, public publishing, Cloudinary image uploads, account access by email OTP, and Razorpay checkout for the Base plan.

## Run locally

```sh
npm install
npm run dev
```

Set `VITE_API_URL` to the deployed API base URL (for example, `https://your-api.onrender.com`) in Vercel Project Settings → Environment Variables for Production, Preview and Development as appropriate. Vite embeds this value at build time. For local API development, use `VITE_API_URL=http://localhost:5000` in `.env.local`. Leave it blank only when you have separately configured a same-origin reverse proxy; the supplied `vercel.json` handles SPA routes, not API proxying.

## Build

```sh
npm run lint
npm run build
```

The API, MongoDB connection and provider setup instructions are in [the backend repository](https://github.com/w3lalitsaini/Devfolio-backend). Configure MongoDB, SMTP or Brevo, Cloudinary and Razorpay in the backend environment before enabling the corresponding live features.
