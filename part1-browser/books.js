// Part 1, steps 1-2. Run with:  node books.js
export const books = [
  { title: 'Calculus: Early Transcendentals', author: 'James Stewart', price: 4500, status: 'available' },
  { title: 'Introduction to Algorithms', author: 'T. Cormen', price: 6000, status: 'sold' },
  { title: 'Database System Concepts', author: 'A. Silberschatz', price: 3500, status: 'available' },
  { title: 'Clean Code', author: 'Robert C. Martin', price: 2800, status: 'available' },
  { title: 'Operating System Concepts', author: 'A. Silberschatz', price: 5200, status: 'sold' },
];

export const availableBooks = books.filter((b) => b.status === 'available');
export const availableTitles = availableBooks.map((b) => b.title);
export const availableTotal = availableBooks.reduce((sum, b) => sum + b.price, 0);

export const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function loadBooks() {
  await wait(1000);
  return books;
}

// Demo output (only when run directly with node)
if (typeof window === 'undefined') {
  console.log('Available:', availableBooks);
  console.log('Titles:', availableTitles);
  console.log('Total price of available books:', availableTotal);
  console.log('Loading...');
  loadBooks().then((b) => console.log(`Loaded ${b.length} books`));
}
