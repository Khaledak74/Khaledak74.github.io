(() => {
  const form = document.querySelector('[data-knowledge-filter]');
  const cards = Array.from(document.querySelectorAll('[data-knowledge-card]'));
  if (!form || !cards.length) return;

  const inputs = Array.from(form.querySelectorAll('input[type="checkbox"][name="category"]'));
  const count = form.querySelector('[data-filter-count]');
  const resultCount = document.querySelector('[data-result-count]');
  const empty = document.querySelector('[data-empty-state]');

  function applyFilters() {
    const selected = new Set(inputs.filter(input => input.checked).map(input => input.value));
    let visible = 0;
    for (const card of cards) {
      const show = selected.size === 0 || selected.has(card.dataset.knowledgeCard);
      card.hidden = !show;
      if (show) visible += 1;
    }
    if (count) count.textContent = selected.size ? `${selected.size} selected` : 'All categories';
    if (resultCount) resultCount.textContent = `${visible} ${visible === 1 ? 'category' : 'categories'}`;
    if (empty) empty.classList.toggle('is-visible', visible === 0);
  }

  for (const input of inputs) input.addEventListener('change', applyFilters);
  const clear = form.querySelector('[data-clear-filters]');
  if (clear) clear.addEventListener('click', () => {
    for (const input of inputs) input.checked = false;
    applyFilters();
  });
  applyFilters();
})();
