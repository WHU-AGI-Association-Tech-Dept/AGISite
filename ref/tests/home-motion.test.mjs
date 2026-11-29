import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';
import test from 'node:test';

const source = readFileSync(new URL('../src/scripts/home-motion.js', import.meta.url), 'utf8').replace('export function', 'function');
const css = readFileSync(new URL('../src/styles/home-motion.css', import.meta.url), 'utf8');

function mount({ reduced = false, supported = true } = {}) {
  const observers = [], listeners = new Map(), frames = new Map();
  let frameId = 0;
  const element = top => ({
    classes: new Set(), properties: new Map(),
    classList: { add(...names) { names.forEach(n => this.owner.classes.add(n)); }, remove(...names) { names.forEach(n => this.owner.classes.delete(n)); } },
    style: { setProperty(name, value) { this.owner.properties.set(name, value); } },
    rect: { top, height: 600 }, getBoundingClientRect() { return this.rect; },
  });
  const items = [element(-100), element(300), element(900)];
  const panorama = element(800);
  for (const item of [...items, panorama]) {
    item.classList.owner = item;
    item.style.owner = item;
    item.parentElement = { children: items };
  }
  const preference = { matches: reduced, addEventListener(_name, callback) { this.change = callback; } };
  class Observer {
    constructor(callback) { this.callback = callback; this.targets = new Set(); observers.push(this); }
    observe(target) { this.targets.add(target); }
    unobserve(target) { this.targets.delete(target); }
    disconnect() { this.targets.clear(); }
  }
  const window = {
    innerHeight: 800, matchMedia: () => preference,
    requestAnimationFrame(callback) { frames.set(++frameId, callback); return frameId; },
    cancelAnimationFrame(id) { frames.delete(id); },
    addEventListener(name, callback) { listeners.set(name, callback); },
    removeEventListener(name) { listeners.delete(name); },
  };
  if (supported) window.IntersectionObserver = Observer;
  runInNewContext(source + '\ninitHomeMotion();', {
    window, IntersectionObserver: supported ? Observer : undefined,
    document: { querySelectorAll: () => items, querySelector: () => panorama },
  });
  return { items, panorama, observers, preference, listeners, frames };
}

test('reduced motion or missing observer leaves all content visible', () => {
  for (const options of [{ reduced: true }, { supported: false }]) {
    const state = mount(options);
    assert.equal(state.observers.length, 0);
    assert(state.items.every(item => !item.classes.has('reveal-pending')));
    assert.equal(state.listeners.size, 0);
  }
});

test('reveals stagger once and leave content above a hash destination visible', () => {
  const { items, observers } = mount();
  assert(!items[0].classes.has('reveal-pending'));
  assert.equal(items[2].properties.get('--reveal-delay'), '170ms');
  observers[0].callback([{ target: items[1], isIntersecting: false }]);
  assert(items[1].classes.has('reveal-pending'));
  observers[0].callback([{ target: items[1], isIntersecting: true }]);
  assert(!items[1].classes.has('reveal-pending'));
  assert(!observers[0].targets.has(items[1]));
});

test('panorama scroll work is batched and only runs while the image is in view', () => {
  const { panorama, observers, listeners, frames } = mount();
  listeners.get('scroll')();
  assert.equal(frames.size, 0);
  observers[1].callback([{ isIntersecting: true }]);
  listeners.get('scroll')();
  listeners.get('scroll')();
  assert.equal(frames.size, 1);
  const update = [...frames.values()][0];
  frames.clear(); update();
  assert.equal(panorama.properties.get('--panorama-shift'), '-30.00px');
  assert.equal(panorama.properties.get('--panorama-inset'), '5.00%');
  panorama.rect.top = -600;
  listeners.get('scroll')();
  [...frames.values()][0](); frames.clear();
  assert.equal(panorama.properties.get('--panorama-shift'), '30.00px');
  assert.equal(panorama.properties.get('--panorama-inset'), '0.00%');
  observers[1].callback([{ isIntersecting: false }]);
  listeners.get('scroll')();
  assert.equal(frames.size, 0);
});

test('changing reduced-motion preference stops work and reveals every item', () => {
  const state = mount();
  state.observers[1].callback([{ isIntersecting: true }]);
  state.preference.matches = true;
  state.preference.change();
  assert(state.items.every(item => !item.classes.has('reveal-pending')));
  assert(!state.panorama.classes.has('panorama-motion'));
  assert.equal(state.frames.size, 0);
  assert.equal(state.listeners.size, 0);
  assert(state.observers.every(observer => observer.targets.size === 0));
});

test('CSS preserves keyboard focus and static reduced-motion presentation', () => {
  assert(css.includes('.reveal-item:focus-within'));
  assert(css.includes('@media (prefers-reduced-motion: reduce)'));
  assert(css.includes('.reveal-item.reveal-pending { opacity: 1;'));
  const home = readFileSync(new URL('../src/pages/index.astro', import.meta.url), 'utf8');
  assert(home.includes('.academic-intro { position: sticky; top: 40px;'));
  assert(home.includes('@media (prefers-reduced-motion: reduce) { .academic-intro { position: static; } }'));
});
