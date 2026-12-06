# Serein — Ecommerce frontend

A responsive React storefront for the MERN ecommerce assignment. The frontend uses React Router, Redux Toolkit, Bootstrap utilities, and Axios.

## Run locally

1. Start the backend API on port 3000.
2. From this folder, run `npm install` and then `npm run dev`.
3. Open the local URL printed by Vite.

Set `VITE_API_URL` in `.env.local` to the backend API base URL. For local development, use `VITE_API_URL=http://localhost:3000/api`. Vite reads this value when it starts, so restart the dev server after changing it.

The UI expects these API operations:

- `GET /products` with optional `search`, `category`, `minPrice`, `maxPrice`, and `sort` query parameters
- `GET /products/:id`
- `POST /auth/register` and `POST /auth/login`
- `POST /orders` and `GET /orders/my-orders` (JWT required)
- `GET /analytics/recommendations` (JWT required)

The contact form opens a prefilled email to `hello@serein.store`; replace that address with the store's support address before launch.

## Production build

Set `VITE_API_URL` to the deployed API URL, then run `npm run build`. The generated static site is in `dist/` and can be deployed to Netlify, Vercel, or another static host. Configure the host to serve `index.html` for client-side routes.
