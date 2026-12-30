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
| `GET` | `/api/categories` | Categories with published listing counts |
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

Run `npm test` for focused auth, product validation, and image-signature tests.
