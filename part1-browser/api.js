// Part 1, step 4-5: fetching only. Stand-in API until our own server exists.
const URL = 'https://jsonplaceholder.typicode.com/posts?_limit=5';
// To prove the error state works, break it on purpose, e.g.:
// const URL = 'https://jsonplaceholder.typicode.com/postzzz?_limit=5';

export async function fetchPosts() {
  const response = await fetch(URL);
  // fetch only rejects on network failure. A 404/500 is still a "successful" fetch,
  // so we must check response.ok and throw ourselves.
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  return response.json(); // second await happens in the caller
}
