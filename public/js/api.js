// Part 6: all fetch calls live here.
// The token is kept in a module-level variable (memory only), never hard-coded.
let token = null;

export class AuthError extends Error {}

export const isLoggedIn = () => token !== null;

async function request(path, { method = 'GET', body, auth = false } = {}) {
  const headers = {};
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (auth && token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(path, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    /* non-JSON reply */
  }

  // fetch does not reject on 4xx/5xx, so we check response.ok ourselves
  if (response.status === 401 && auth) throw new AuthError('Please log in first');
  if (!response.ok) throw new Error(payload?.message || `Request failed (${response.status})`);
  return payload;
}

export async function getBooks() {
  const payload = await request('/api/books');
  return payload.data;
}

export async function login(email, password) {
  const payload = await request('/api/auth/login', { method: 'POST', body: { email, password } });
  token = payload.data.token;
  return payload.data.user;
}

export async function addBook(book) {
  const payload = await request('/api/books', { method: 'POST', body: book, auth: true });
  return payload.data;
}
