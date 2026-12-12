# CampusBooks

Second-hand textbook marketplace: Express + MongoDB (Mongoose) + JWT, with a vanilla-JS front end.

## Run it
```bash
npm install
cp .env.example .env     # then edit MONGO_URI and JWT_SECRET
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"   # paste into JWT_SECRET
npm run dev              # http://localhost:3000
```
Part 1 practice page: open `part1-browser/index.html` with VS Code Live Server.

## Structure
```
server.js              app setup, middleware order, 404 + error handlers
config/db.js           Mongo connection
models/                Book.js, User.js
controllers/           bookController.js, authController.js
routes/                bookRoutes.js, authRoutes.js (no logic, only wiring)
middleware/            logger, auth (verifyToken, requireRole), validateId, errorHandlers
utils/response.js      { success, message, data } helper
public/                home.html + js/api.js, ui.js, script.js
part1-browser/         Part 1 exercises (books.js, fetch page, ES modules)
postman/               importable collection (variables: baseUrl, token, bookId)
docs/                  TEST_TABLE.md, CHECKPOINTS.md
```

## Endpoints
| Method | URL | Auth | Success |
|--------|-----|------|---------|
| POST | /api/auth/register | - | 201 |
| POST | /api/auth/login | - | 200 (JWT, 1h) |
| GET | /api/books (`?status=&minPrice=&maxPrice=&page=&limit=`) | - | 200 |
| GET | /api/books/search?title= | - | 200 |
| GET | /api/books/:id | - | 200 |
| POST | /api/books | token | 201 |
| PUT | /api/books/:id | token (owner/admin) | 200 |
| PATCH | /api/books/:id | token (owner/admin) | 200 |
| DELETE | /api/books/:id | token + admin | 200 |

Errors: 400 validation/bad id, 401 missing/bad token, 403 forbidden, 404 not found, 409 duplicate email.

## Making an admin
Registration always creates role `user`. To test the 403/admin extension, change one user's `role` to `admin` in Compass, then log in again.

## Notes
- Challenge extensions included: seller stored on each book (edit = owner or admin), filter by status/price, paging.
- DELETE is admin-only per the Part 5 extension, so it overrides the seller rule.
- Hand-in items you must produce yourself: GitHub push, completed test table, screenshots, reflection.
