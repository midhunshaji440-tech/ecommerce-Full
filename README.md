# Ecommerce Store

Full stack MERN ecommerce project. This repository contains both the React/Vite storefront and the Express/MongoDB API.

## Project folders

- `ecommerce-frontend/` — React storefront
- `ecommerce-backend/` — Express API, MongoDB models, authentication, orders, and recommendations

## Run locally

Start the API and storefront in separate terminals.

### Backend

1. In `ecommerce-backend`, copy `.env.example` to `.env` and set `MONGO_URI` and a secure `JWT_SECRET`.
2. Run `npm install`, then `npm run dev`.

### Frontend

1. In `ecommerce-frontend`, copy `.env.example` to `.env.local`. Set `VITE_API_URL=http://localhost:3000/api`.
2. Run `npm install`, then `npm run dev`.

## Features

- Product catalog, search, categories, price filters, and sorting
- Registration, login, JWT session validation, and protected routes
- Persistent cart, checkout, order history, and cancellation
- Admin protected product, user, and order APIs
- Recommendations using CSV category scores and signed in purchase history
- Responsive storefront with laptop and headphone product images

## Deployment

The root `render.yaml` configures the API service with `ecommerce-backend` as its service directory. Set `MONGO_URI` and `JWT_SECRET` in the Render service environment.

The root `vercel.json` configures the storefront build. Set `VITE_API_URL` in Vercel to the deployed backend URL ending in `/api`. The included `netlify.toml` also supports deploying the frontend from this repository.
