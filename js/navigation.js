'use strict';

const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#primary-nav');
const desktop = window.matchMedia('(min-width: 74rem)');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.hidden = !desktop.matches && !open;
  nav.classList.toggle('menu-open', open && !desktop.matches);
}

function syncViewport() {
  const focusWasInNav = nav.contains(document.activeElement);
  const focusWasOnButton = document.activeElement === menu;
  menu.hidden = desktop.matches;
  setMenu(false);
  if (!desktop.matches && focusWasInNav) menu.focus();
  if (desktop.matches && focusWasOnButton) nav.querySelector('a').focus();
}

menu.addEventListener('click', () => setMenu(nav.hidden));
nav.addEventListener('click', event => {
  if (!desktop.matches && event.target.closest('a')) {
    setMenu(false);
    menu.focus();
  }
});
document.querySelector('.site-header').addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
desktop.addEventListener('change', syncViewport);
syncViewport();
