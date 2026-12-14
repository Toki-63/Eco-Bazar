# API Integration Guide
**No backend contract exists yet.** Everything below marked ASSUMPTION was chosen by the frontend for convenience and must be replaced with whatever the owner's Express API actually exposes.
- `src/services/api.js`: Axios instance, `baseURL = import.meta.env.VITE_API_BASE_URL` (see `.env.example`, default placeholder `http://localhost:5000/api`). Request interceptor adds `Authorization: Bearer <token>` (ASSUMPTION). Response interceptor normalises errors to `{message,status}`.
- `src/services/tokenStorage.js`: localStorage token helper (ASSUMPTION; swap for cookies if backend uses them).
- `authService.js`: `USE_MOCK = true`. ASSUMED endpoints: POST /auth/login, /auth/register, /auth/forgot-password (and /auth/reset-password not yet wired). ASSUMED response `{user, token}`.
- `productService.js`: `USE_MOCK = true`. ASSUMED GET /products (`{items}`), GET /products/:id, GET /categories; `sendContactMessage` mock (ASSUMED POST /contact).
- Checkout: `placeOrder` is a local mock in `pages/Checkout.jsx` (ASSUMED POST /orders). No payment processing.
- `mockData.js`: demo products/FAQs, not database data. Product shape used by UI: `{id,name,category,price,oldPrice,rating,image,badge,stock,description}`. MongoDB `_id` will need mapping to `id`.
**To integrate:** set `USE_MOCK=false` per service, adapt paths/field names to the real API, keep all calls inside `src/services`. Pending backend work: auth, products, categories, orders, contact, blog, user profile/dashboard, reviews, wishlist/cart persistence. Never create these in the frontend repo.
