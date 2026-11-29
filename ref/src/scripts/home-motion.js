export function initHomeMotion() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches || !('IntersectionObserver' in window)) return;

  const items = [...document.querySelectorAll('.campus-heading, .campus-story, .academic-column, .partner-names > li, .panorama-copy > *')];
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove('reveal-pending');
      reveal.unobserve(entry.target);
    }
  }, { threshold: 0, rootMargin: '0px 0px -32px 0px' });

  for (const item of items) {
    // Existing hash destinations and content above the viewport stay visible.
    if (item.getBoundingClientRect().top < 0) continue;
    const index = [...item.parentElement.children].indexOf(item);
    item.style.setProperty('--reveal-delay', `${Math.min(index, 4) * 85}ms`);
    item.classList.add('reveal-item', 'reveal-pending');
    reveal.observe(item);
  }

  const panorama = document.querySelector('.showcase-panorama');
  let frame = 0;
  let active = false;
  const update = () => {
    frame = 0;
    if (!panorama || !active) return;
    const rect = panorama.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
    panorama.style.setProperty('--panorama-shift', `${((progress - .5) * 60).toFixed(2)}px`);
    panorama.style.setProperty('--panorama-inset', `${(Math.max(0, (.35 - progress) / .35) * 5).toFixed(2)}%`);
  };
  const schedule = () => {
    if (active && !frame) frame = window.requestAnimationFrame(update);
  };
  const view = new IntersectionObserver(entries => {
    active = entries.some(entry => entry.isIntersecting);
    schedule();
  });
  if (panorama) {
    panorama.classList.add('panorama-motion');
    view.observe(panorama);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
  }

  const stop = () => {
    if (!reduced.matches) return;
    reveal.disconnect();
    view.disconnect();
    for (const item of items) item.classList.remove('reveal-pending');
    panorama?.classList.remove('panorama-motion');
    if (frame) window.cancelAnimationFrame(frame);
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
  };
  reduced.addEventListener('change', stop);
}
