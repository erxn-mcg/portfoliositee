document.querySelectorAll('[data-catalogue]').forEach(section => {
  const input = section.querySelector('[data-search-input]');
  const select = section.querySelector('[data-topic-select]');
  const items = Array.from(section.querySelectorAll('[data-item]'));
  const result = section.querySelector('[data-results]');
  const empty = section.querySelector('[data-no-results]');
  if (!input) return;
  if (select) {
    const topics = [...new Set(items.map(item => item.dataset.topic).filter(Boolean))].sort();
    topics.forEach(topic => {const option = document.createElement('option'); option.value = topic; option.textContent = topic; select.append(option);});
  }
  function filter() {
    const words = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    let count = 0;
    items.forEach(item => {
      const text = (item.dataset.search || item.textContent || '').toLowerCase();
      const match = (!select || !select.value || item.dataset.topic === select.value) && words.every(word => text.includes(word));
      item.hidden = !match; if (match) count++;
    });
    if (result) result.textContent = count + (count === 1 ? ' result' : ' results');
    if (empty) empty.hidden = count > 0 || (items.length === 0 && !!select);
  }
  const query = new URLSearchParams(location.search).get('q');
  if (query) input.value = query;
  input.addEventListener('input', filter);
  if (select) select.addEventListener('change', filter);
  filter();
});
