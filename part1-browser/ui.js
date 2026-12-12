// Part 1: drawing only.
export function setLoading(button, output, isLoading) {
  button.disabled = isLoading;
  if (isLoading) output.textContent = 'Loading...';
}

export function showError(output, message) {
  output.textContent = `Error: ${message}`;
  output.className = 'error';
}

export function showList(output, items) {
  output.className = '';
  output.textContent = '';
  const ul = document.createElement('ul');
  items.forEach((item) => {
    const li = document.createElement('li');
    li.textContent = item.title;
    ul.appendChild(li);
  });
  output.appendChild(ul);
}
