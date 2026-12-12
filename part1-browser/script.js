// Part 1: wiring only.
import { fetchPosts } from './api.js';
import { setLoading, showError, showList } from './ui.js';

const button = document.getElementById('loadBtn');
const output = document.getElementById('output');

button.addEventListener('click', async () => {
  setLoading(button, output, true);
  try {
    const posts = await fetchPosts();
    showList(output, posts);
  } catch (err) {
    showError(output, err.message);
  } finally {
    button.disabled = false; // always re-enable, success or failure
  }
});
