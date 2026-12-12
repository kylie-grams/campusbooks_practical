// Part 6: drawing only. textContent is used everywhere so book data can never inject HTML.
export function setStatus(el, message, type = '') {
  el.textContent = message;
  el.className = `status ${type}`.trim();
}

export function renderBooks(listEl, books) {
  listEl.textContent = '';
  if (books.length === 0) {
    const li = document.createElement('li');
    li.textContent = 'No books listed yet.';
    listEl.appendChild(li);
    return;
  }
  books.forEach((book) => {
    const li = document.createElement('li');

    const info = document.createElement('span');
    info.textContent = `${book.title} by ${book.author} - ${book.price}`;

    const badge = document.createElement('span');
    badge.className = `badge ${book.status}`;
    badge.textContent = book.status;

    li.append(info, badge);
    listEl.appendChild(li);
  });
}

export function renderAuthState(el, user) {
  el.textContent = user ? `Logged in as ${user.name} (${user.role})` : 'Not logged in';
}
