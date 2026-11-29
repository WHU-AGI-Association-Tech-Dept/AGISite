import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';
import test from 'node:test';

const source = readFileSync(new URL('../src/scripts/showcase-reveal.js', import.meta.url), 'utf8').replace('export function', 'function');
const cardSource = readFileSync(new URL('../src/components/ShowcaseCard.astro', import.meta.url), 'utf8');

function mount({ reduced = false, supported = true } = {}) {
  const observers = [];
  const cards = [-10, 240, 1200].map(top => {
    const classes = new Set(), listeners = new Map();
    return { classes, listeners, getBoundingClientRect: () => ({ top }),
      classList: { add: (...names) => names.forEach(name => classes.add(name)), remove: (...names) => names.forEach(name => classes.delete(name)), contains: name => classes.has(name) },
      addEventListener: (name, handler) => listeners.set(name, handler) };
  });
  const preference = { matches: reduced, addEventListener(_name, handler) { this.change = handler; } };
  class Observer {
    constructor(callback) { this.callback = callback; this.targets = new Set(); observers.push(this); }
    observe(card) { this.targets.add(card); }
    unobserve(card) { this.targets.delete(card); }
    disconnect() { this.targets.clear(); }
  }
  const window = { matchMedia: () => preference };
  if (supported) window.IntersectionObserver = Observer;
  runInNewContext(source + '\ninitShowcaseReveal();', { window, IntersectionObserver: Observer, document: { querySelectorAll: () => cards } });
  return { cards, observers, preference };
}

test('unsupported or reduced-motion environments leave every card immediately visible', () => {
  for (const options of [{ reduced: true }, { supported: false }]) {
    const state = mount(options);
    assert.equal(state.observers.length, 0);
    assert(state.cards.every(card => card.classes.size === 0));
  }
});

test('first viewport entry runs the shell/content sequence once and leaves earlier content visible', () => {
  const { cards, observers } = mount();
  const [observer] = observers;
  assert.equal(cards[0].classes.size, 0);
  assert(cards[1].classes.has('is-reveal-pending'));
  observer.callback([{ target: cards[1], isIntersecting: true }]);
  assert(!cards[1].classes.has('is-reveal-pending'));
  assert(cards[1].classes.has('is-reveal-entering'));
  assert(!observer.targets.has(cards[1]));
  cards[1].listeners.get('animationend')({ target: {} });
  assert(cards[1].classes.has('is-reveal-entering'));
  cards[1].listeners.get('animationend')({ target: cards[1] });
  observer.callback([{ target: cards[1], isIntersecting: true }]);
  assert.equal(cards[1].classes.size, 0);
});

test('focus and animation cancellation immediately reveal content, including after filtering', () => {
  const { cards, observers } = mount();
  cards[1].listeners.get('focusin')();
  assert.equal(cards[1].classes.size, 0);
  observers[0].callback([{ target: cards[2], isIntersecting: true }]);
  cards[2].listeners.get('animationcancel')({ target: cards[2] });
  assert.equal(cards[2].classes.size, 0);
});

test('changing the motion preference reveals all pending cards and disconnects observation', () => {
  const { cards, observers, preference } = mount();
  preference.matches = true;
  preference.change();
  assert(cards.every(card => card.classes.size === 0));
  assert.equal(observers[0].targets.size, 0);
});

test('both card regions fade together only after the smaller grey shell expands and corners settle', () => {
  assert(cardSource.includes('data-showcase-reveal'));
  assert(cardSource.includes('initShowcaseReveal()'));
  assert(cardSource.includes('border-radius: 220px 220px 14px 14px'));
  assert(cardSource.includes('transform: scale(.95)'));
  assert(cardSource.includes('62%, 100%'));
  assert(cardSource.includes('@keyframes work-card-content { 0%, 62% { opacity: 0; } 100% { opacity: 1; } }'));
  assert(cardSource.includes('.work-card.is-reveal-entering > .work-card-media, .work-card.is-reveal-entering > .work-card-copy'));
  assert(cardSource.includes('animation: none; opacity: 1'));
  const home = readFileSync(new URL('../src/scripts/home-motion.js', import.meta.url), 'utf8');
  assert(!home.includes('.research-columns > article'));
});
