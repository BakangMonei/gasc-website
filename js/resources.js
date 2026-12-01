'use strict';

const filters = document.querySelector('.filters');
const buttons = [...filters.querySelectorAll('button')];
const cards = [...document.querySelectorAll('[data-category]')];
const count = document.querySelector('#resource-count');

filters.addEventListener('click', event => {
  const selected = event.target.closest('button[data-filter]');
  if (!selected) return;
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button === selected));
  }
  const category = selected.dataset.filter;
  let visible = 0;
  for (const card of cards) {
    card.hidden = category !== 'all' && card.dataset.category !== category;
    if (!card.hidden) visible++;
  }
  count.textContent = visible === 1 ? '1 resource shown' : visible + ' resources shown';
});
count.textContent = cards.length + ' resources shown';
filters.hidden = false;
count.hidden = false;
