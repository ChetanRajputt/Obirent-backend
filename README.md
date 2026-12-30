# Obirent API

## Auth API

The browser uses an HTTP-only `obirent_session` cookie. It expires after seven days and is secure in production. Passwords are stored as salted scrypt hashes; session tokens are random and only their SHA-256 hashes are stored in MongoDB.

All responses use `{ "success": true, "data": ... }`; errors use `{ "success": false, "message": "..." }`.

| Method | Path | Purpose |
| --- | --- | --- |
| `POST` | `/api/auth/register` | Create an account and sign in |
| `POST` | `/api/auth/login` | Sign in |
| `GET` | `/api/auth/me` | Return the current user; responds `401` without a valid session |
| `POST` | `/api/auth/logout` | Revoke the current session and clear its cookie |

Registration accepts `name`, `email`, `phone` (10-digit Indian mobile number), and `password`. Passwords must be at least eight characters with a letter and a number. Login accepts `email` and `password`. The response user is `{ id, name, email, role }`; the password and session token are never returned in JSON.

Set `MONGODB_DATABASE_URI` and `CLIENT_ORIGIN` as shown in `.env.example`. The frontend API base URL should point to the API prefix, for example `http://localhost:5000/api`.

## Product API

Product and category endpoints use the same success/error envelopes as auth. Public listing images are served from `/uploads/products/`; uploaded photos are limited to five JPEG, PNG, or WebP files, up to 5 MB each.

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/categories` | Categories and their subcategories |
| `GET` | `/api/products` | Filtered, sorted, paginated published listings |
| `GET` | `/api/products/featured` | Featured published listings |
| `GET` | `/api/products/recent` | Latest published listings |
| `GET` | `/api/products/owner/:ownerId?excludeId=:productId` | Other public listings by the owner |
| `GET` | `/api/products/:id` | Public listing detail (never includes owner phone) |
| `GET` | `/api/products/:id/contact` | Owner phone; requires a session |
| `GET` | `/api/products/mine` | Current owner's listings; requires a session |
| `GET` | `/api/products/:id/manage` | Listing detail for its owner; requires a session |
| `POST` | `/api/products` | Create listing with `multipart/form-data`; requires a session |
| `PATCH` | `/api/products/:id` | Update own listing and retained/new photos; requires a session |
| `DELETE` | `/api/products/:id` | Delete own listing and its photos; requires a session |

Product create/update fields are `title`, `description`, `categoryId`, `price`, `pricePeriod`, `securityDeposit`, `city`, and `isAvailable`; uploads use the `images` field. Update requests also send `keepImages` as a JSON array of existing image URLs. Ownership is checked server-side.

Categories and subcategories are stored as MongoDB category records, with each subcategory linked to its parent by `parentId`. Run `npm run seed:categories` after configuring `.env` to insert or update the initial category tree; rerunning the seed is safe. `GET /api/categories` returns root categories with their children nested in the response. Product create/update requests continue to use the category slug in `categoryId`.

## Phase 1 Admin API

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/plans` | List active subscription plans |
| `POST` | `/api/plans/:id/subscribe` | Activate a plan for the signed-in user |
| `GET` | `/api/subscriptions/me` | Get the signed-in user's active plan, or `null` |
| `GET` | `/api/admin/plans` | List all plans; admin only |
| `POST` | `/api/admin/plans` | Create a plan; admin only |
| `PATCH` | `/api/admin/plans/:id` | Update a plan; admin only |
| `DELETE` | `/api/admin/plans/:id` | Delete a plan; admin only |
| `GET` | `/api/admin/users` | List user accounts; admin only |
| `PATCH` | `/api/admin/users/:id/block` | Block or unblock a user; admin only |

Plan fields are `name`, `description`, `price` (INR), `durationDays`, `listingLimit`, and `isActive`. No plans are seeded; create them from the admin panel. In this phase, selecting an active plan activates it immediately without payment; Razorpay integration is not included. Users can have one active plan at a time. The limit counts currently published listings, and expired plans hide listings from public results and block new listings. Blocking a user revokes their sessions, prevents sign-in, and hides their products from public results. Admin accounts must be provisioned out of band; public registration cannot assign the admin role.

To grant admin access, register the account normally, then run `npm run admin:promote -- person@example.com` from the backend repository.

Run `npm test` for focused auth, product validation, and image-signature tests.
