'use strict';

window.lucide?.createIcons();

const backTop = document.querySelector('.back-top');
function updateBackTop() {
  backTop.hidden = window.scrollY < 500 && document.activeElement !== backTop;
}
window.addEventListener('scroll', updateBackTop, { passive: true });
backTop.addEventListener('blur', updateBackTop);
backTop.addEventListener('click', event => {
  event.preventDefault();
  document.querySelector('.site-header .brand').focus({ preventScroll: true });
  window.scrollTo({ top: 0 });
});
updateBackTop();

function openLinkedArticle() {
  const id = location.hash.slice(1);
  const article = document.getElementById(id);
  const detail = article?.matches('.news-item') && article.querySelector('details');
  if (detail) detail.open = true;
}
window.addEventListener('hashchange', openLinkedArticle);
openLinkedArticle();

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.12 });
  document.querySelectorAll('.card').forEach(card => observer.observe(card));
}
