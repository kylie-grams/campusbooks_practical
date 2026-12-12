# Test table

Run each request in Postman and fill in the **Actual** column yourself.

| # | Request | Expected | Actual |
|---|---------|----------|--------|
| 1 | GET /api/books | 200 and a list | |
| 2 | GET /api/books/not-a-real-id | 400 | |
| 3 | GET /api/books/<valid but unused id> | 404 | |
| 4 | POST /api/books with no token | 401 | |
| 5 | POST /api/auth/register with a new user | 201, no password in the reply | |
| 6 | POST /api/auth/register with the same email | 409 | |
| 7 | POST /api/auth/login with a wrong password | 401, same message as a wrong email | |
| 8 | POST /api/books with a valid token and no title | 400 | |
| 9 | POST /api/books with a valid token and full data | 201 | |
| 10 | PATCH /api/books/:id with status sold | 200 and the new status | |
| 11 | DELETE /api/books/:id as a normal user | 403 | |
| 12 | GET /api/unknown | 404 as JSON, not HTML | |

Valid-but-unused id for test 3: `64b7f0c2a1b2c3d4e5f60789`
