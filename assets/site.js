document.querySelectorAll('[data-catalogue]').forEach(section => {
  const input = section.querySelector('[data-search-input]');
  const select = section.querySelector('[data-topic-select]');
  const items = Array.from(section.querySelectorAll('[data-item]'));
  const result = section.querySelector('[data-results]');
  const empty = section.querySelector('[data-no-results]');
  const topics = [...new Set(items.map(item => item.dataset.topic).filter(Boolean))].sort();
  topics.forEach(topic => {const option = document.createElement('option'); option.value = topic; option.textContent = topic; select.append(option);});
  function filter() {
    const words = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    let count = 0;
    items.forEach(item => {
      const text = (item.dataset.search || '').toLowerCase();
      const match = (!select.value || item.dataset.topic === select.value) && words.every(word => text.includes(word));
      item.hidden = !match; if (match) count++;
    });
    result.textContent = count + (count === 1 ? ' result' : ' results');
    empty.hidden = count > 0 || items.length === 0;
  }
  input.addEventListener('input', filter); select.addEventListener('change', filter); filter();
});