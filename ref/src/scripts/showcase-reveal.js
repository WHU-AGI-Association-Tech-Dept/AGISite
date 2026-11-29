export function initShowcaseReveal() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches || !('IntersectionObserver' in window)) return;
  const cards = [...document.querySelectorAll('[data-showcase-reveal]')];
  if (!cards.length) return;

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting || !entry.target.classList.contains('is-reveal-pending')) continue;
      entry.target.classList.remove('is-reveal-pending');
      entry.target.classList.add('is-reveal-entering');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0, rootMargin: '0px 0px -24px 0px' });

  const finish = card => {
    card.classList.remove('is-reveal-pending', 'is-reveal-entering');
    observer.unobserve(card);
  };
  for (const card of cards) {
    if (card.getBoundingClientRect().top < 0) continue;
    card.addEventListener('focusin', () => finish(card));
    for (const event of ['animationend', 'animationcancel']) card.addEventListener(event, e => {
      if (e.target === card) finish(card);
    });
    card.classList.add('is-reveal-pending');
    observer.observe(card);
  }
  reduced.addEventListener('change', () => {
    if (!reduced.matches) return;
    observer.disconnect();
    cards.forEach(finish);
  });
}
