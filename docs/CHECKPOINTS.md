# Checkpoint notes (study aid: put them in your own words)

**P1** fetch only rejects on network failure; a 404 is still a completed HTTP response, so catch never runs unless you check `response.ok` and throw.

**P2** `next()` passes control to the next middleware/route. If a middleware neither calls it nor replies, the request hangs forever.
`/search` goes before `/:id` because Express matches in order, so `/:id` would capture "search" as an id.

**P3** (a) a book saved without a title: the Model (schema validation). (b) page layout wrong: the View (HTML/CSS/ui.js). (c) wrong status code: the Controller.

**P4** `GET /getAllBooks` -> `GET /api/books`. `POST /deleteBook?id=3` -> `DELETE /api/books/3`.

**P5** 401 = not authenticated (no/invalid token). 403 = authenticated but not allowed. A JWT has header, payload and signature; the signature makes it trustworthy.

**P6** The page and the API come from the same origin (same protocol, host and port), so the browser's same-origin policy is satisfied and no CORS headers are needed.
