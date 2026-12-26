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

Run `npm test` for the focused auth input-contract tests.
