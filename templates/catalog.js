const grid = document.querySelector('#results');
const cards = [...grid.children];
const filters = [...document.querySelectorAll('[data-filter]')];
const query = document.querySelector('#query');
const sort = document.querySelector('#sort');
const reset = document.querySelector('#reset');
let category = 'all';

function update(mode) {
  const term = query.value.trim().toLowerCase();
  const ordered = cards.slice();
  if (sort.value !== 'popular') {
    const direction = sort.value === 'asc' ? 1 : -1;
    ordered.sort((a, b) => direction * (a.dataset.price - b.dataset.price));
  }
  let count = 0;
  for (const card of ordered) {
    const matches = category === 'all' || card.dataset.category === category;
    card.hidden = !matches || !card.textContent.toLowerCase().includes(term);
    if (!card.hidden) count++;
  }
  grid.replaceChildren(...ordered);
  for (const button of filters) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === category));
  }
  document.querySelector('#count').textContent = 'Найдено товаров: ' + count;
  document.querySelector('#empty').hidden = count !== 0;
  reset.hidden = category === 'all' && !query.value && sort.value === 'popular';
  if (!mode || location.protocol === 'file:') return;
  const url = new URL(location.href);
  url.search = '';
  if (category !== 'all') url.searchParams.set('category', category);
  if (term) url.searchParams.set('q', query.value);
  if (sort.value !== 'popular') url.searchParams.set('sort', sort.value);
  if (url.href !== location.href) history[mode](null, '', url);
}

function restore() {
  const params = new URLSearchParams(location.search);
  const selected = params.get('category');
  category = filters.some(b => b.dataset.filter === selected) ? selected : 'all';
  query.value = params.get('q') || '';
  sort.value = ['asc', 'desc'].includes(params.get('sort')) ? params.get('sort') : 'popular';
  update();
}
for (const button of filters) {
  button.onclick = () => {
    category = button.dataset.filter;
    update('pushState');
  };
}
query.oninput = () => update('replaceState');
sort.onchange = () => update('pushState');
reset.onclick = () => {
  category = 'all';
  query.value = '';
  sort.value = 'popular';
  update('pushState');
  query.focus();
};
window.addEventListener('popstate', restore);
restore();
