'use client';

import { useEffect } from 'react';

export default function HomeMotion() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches || !('IntersectionObserver' in window)) return;
    const items = document.querySelectorAll<HTMLElement>('.home-page .campus-heading, .campus-story, .academic-column, .panorama-copy > *');
    const reveal = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.remove('reveal-pending');
        reveal.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -32px 0px' });
    for (const item of items) {
      // Keep initial viewport and hash destinations visible during hydration.
      if (item.getBoundingClientRect().top < window.innerHeight) continue;
      item.classList.add('reveal-item', 'reveal-pending');
      reveal.observe(item);
    }

    const panorama = document.querySelector<HTMLElement>('.showcase-panorama');
    let frame = 0;
    let active = false;
    const update = () => {
      frame = 0;
      if (!panorama || !active) return;
      const rect = panorama.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
      panorama.style.setProperty('--panorama-shift', `${(progress - .5) * 60}px`);
      panorama.style.setProperty('--panorama-inset', `${Math.max(0, (.35 - progress) / .35) * 5}%`);
    };
    const schedule = () => { if (active && !frame) frame = window.requestAnimationFrame(update); };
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
    const cleanup = () => {
      reveal.disconnect();
      view.disconnect();
      for (const item of items) item.classList.remove('reveal-pending', 'reveal-item');
      panorama?.classList.remove('panorama-motion');
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
    const change = () => { if (reduced.matches) cleanup(); };
    reduced.addEventListener('change', change);
    return () => { cleanup(); reduced.removeEventListener('change', change); };
  }, []);
  return null;
}
