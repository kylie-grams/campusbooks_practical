// Part 6: wiring only.
import { getBooks, login, addBook, AuthError } from './api.js';
import { setStatus, renderBooks, renderAuthState } from './ui.js';

const $ = (id) => document.getElementById(id);

async function loadBooks() {
  const btn = $('loadBtn');
  setStatus($('listStatus'), 'Loading...');
  btn.disabled = true;
  try {
    const books = await getBooks();
    renderBooks($('bookList'), books);
    setStatus($('listStatus'), `${books.length} book(s) loaded`, 'success');
  } catch (err) {
    setStatus($('listStatus'), `Error: ${err.message}`, 'error');
  } finally {
    btn.disabled = false;
  }
}

$('loadBtn').addEventListener('click', loadBooks);

$('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  setStatus($('loginStatus'), 'Logging in...');
  try {
    const user = await login($('loginEmail').value, $('loginPassword').value);
    renderAuthState($('authState'), user);
    setStatus($('loginStatus'), 'Login successful', 'success');
    $('loginPassword').value = '';
  } catch (err) {
    setStatus($('loginStatus'), err.message, 'error');
  }
});

$('bookForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  setStatus($('bookStatus'), 'Saving...');
  try {
    await addBook({
      title: $('bookTitle').value,
      author: $('bookAuthor').value,
      price: Number($('bookPrice').value),
    });
    setStatus($('bookStatus'), 'Book added', 'success');
    e.target.reset();
    loadBooks();
  } catch (err) {
    // 401 -> friendly message instead of a crash
    const msg = err instanceof AuthError ? err.message : `Error: ${err.message}`;
    setStatus($('bookStatus'), msg, 'error');
  }
});

loadBooks();
