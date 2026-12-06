# E-Commerce Backend API

A RESTful E-Commerce Backend built using Node.js, Express.js, and MongoDB. This project provides secure authentication, role-based access control, product management, order processing, analytics, and personalized product recommendations.

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT Authentication
- bcryptjs
- Role-Based Access Control (RBAC)
- Altair AI Studio (RapidMiner)

## Features

- User registration and login
- Password hashing using bcryptjs
- JWT authentication
- Role-based access control
- Admin-only product management
- Product CRUD operations
- Product search, filtering, and sorting
- User profile management
- Order creation and management
- Order cancellation and stock restoration
- Analytics API
- Personalized product recommendation API
- Centralized error handling
- MongoDB Atlas integration
- Render deployment

## Recommendation System

The recommendation system was developed using Altair AI Studio.

A sample product interaction dataset was used to build a Decision Tree classification model and a recommendation scoring workflow.

The recommendation workflow calculates scores using:
- Product views
- Cart additions
- Product ratings
- Previous purchases

The exported CSV supplies category-level recommendation scores. The API combines those RapidMiner scores with the signed-in user's order history, then ranks real, in-stock MongoDB products for the frontend.

## Installation

1. Clone the repository:

   `git clone YOUR_GITHUB_REPOSITORY_URL`

2. Navigate to the project directory:

   `cd ecommerce-backend`

3. Install dependencies:

   `npm install`

4. Copy `.env.example` to `.env` in the root directory and replace the placeholders:

   ```env
   PORT=3000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key
   JWT_EXPIRES_IN=1d
   ```

5. Start the development server:

   `npm run dev`

## API Routes

| Feature | Method | Endpoint |
|---|---|---|
| Register | POST | `/api/auth/register` |
| Login | POST | `/api/auth/login` |
| View Products | GET | `/api/products` |
| View Product | GET | `/api/products/:id` |
| Create Product | POST | `/api/products` |
| Update Product | PUT | `/api/products/:id` |
| Delete Product | DELETE | `/api/products/:id` |
| Get own profile | GET | `/api/users/me` (JWT) |
| Update own profile | PUT | `/api/users/me` (JWT) |
| Create order | POST | `/api/orders` (JWT) |
| Get own orders | GET | `/api/orders/my-orders` (JWT) |
| Get order | GET | `/api/orders/:id` (JWT) |
| Cancel pending order | PATCH | `/api/orders/:id/cancel` (JWT) |
| Personalized recommendations | GET | `/api/analytics/recommendations` (JWT) |
| Admin product changes | POST/PUT/DELETE | `/api/products` and `/api/products/:id` (admin JWT) |
| Admin order management | GET/PATCH | `/api/orders` and `/api/orders/:id/status` (admin JWT) |
| Admin user management | GET/PUT/DELETE | `/api/users` and `/api/users/:id` (admin JWT) |

*Some routes may have additional parameters or authorization requirements.*

## Authentication

Protected routes require a JWT Bearer token.

Authorization is implemented using role-based access control:

- Admin: Authorized administrative operations.
- User: Authenticated user operations.
- Guest: Public access to available resources.

## Deployment

**Platform:** Render

The previously documented Render URL currently returns 404. Deploy this backend and set `VITE_API_URL` in the frontend hosting settings to the new service URL plus `/api` before publishing the frontend.

## Testing

API endpoints were tested using Postman.

Testing included:
- User registration and login
- JWT authentication
- Unauthorized access handling
- Role-based authorization
- Product CRUD operations
- Product search and filtering
- Product sorting
- Order management
- Personalized recommendations

## Project Status

Core backend functionality is implemented. Deployment needs to be refreshed because the previously documented Render service URL is no longer available.
