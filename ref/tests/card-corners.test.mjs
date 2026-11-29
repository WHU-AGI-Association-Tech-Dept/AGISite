import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';
import test from 'node:test';
import { computeCardCorners } from '../src/scripts/card-corners.js';

const unit = { width: 1, height: 1 };

test('a news pair has large outer corners and small shared inner corners', () => {
  assert.deepEqual(computeCardCorners([unit, unit], 2), ['18px 8px 8px 18px', '8px 18px 18px 8px']);
  assert.deepEqual(computeCardCorners([unit, unit], 1), ['18px 18px 8px 8px', '8px 8px 18px 18px']);
});

test('spanning cards retain cohesive corners at the three-column gallery boundary', () => {
  const corners = computeCardCorners([{ width: 2, height: 1 }, { width: 1, height: 2 }, unit, unit], 3);
  assert.deepEqual(corners, ['18px 8px 8px 8px', '8px 18px 18px 8px', '8px 8px 8px 18px', '8px 8px 8px 8px']);
});

test('the complete mixed gallery has only four large exterior corners', () => {
  const layouts = ['horizontal', 'portrait', 'standard', 'standard', 'horizontal', 'standard', 'standard', 'horizontal', 'standard', 'standard', 'standard', 'horizontal', 'standard'];
  const spans = layouts.map(layout => ({ width: layout === 'horizontal' ? 2 : 1, height: layout === 'portrait' ? 2 : 1 }));
  const corners = computeCardCorners(spans, 3);
  assert.equal(corners[0], '18px 8px 8px 8px');
  assert.equal(corners[1], '8px 18px 8px 8px');
  assert.equal(corners[11], '8px 8px 8px 18px');
  assert.equal(corners[12], '8px 8px 18px 8px');
  assert.equal(corners.join(' ').split(' ').filter(value => value === '18px').length, 4);
});

test('odd final rows keep their exposed lower corners and invalid spans cannot loop', () => {
  assert.deepEqual(computeCardCorners([unit], 1), ['18px 18px 18px 18px']);
  const corners = computeCardCorners(Array(5).fill(unit), 2);
  assert.equal(corners[3], '8px 8px 18px 8px');
  assert.equal(corners[4], '8px 8px 18px 18px');
  assert.deepEqual(computeCardCorners([], 3), []);
  assert.throws(() => computeCardCorners([unit], 0), RangeError);
  assert.throws(() => computeCardCorners([{ width: 2, height: 1 }], 1), RangeError);
});

test('filtering and viewport resizing recompute corners using only visible cards', () => {
  const root = { dataset: { showcaseFiltered: 'false' } };
  const makeCard = variant => ({ hidden: false, classList: { contains: name => name === variant }, style: { values: new Map(), setProperty(key, value) { this.values.set(key, value); } } });
  const cards = [makeCard('work-card-horizontal'), makeCard('work-card-portrait'), makeCard('standard'), makeCard('standard')];
  const gallery = { classList: { contains: () => false }, closest: () => root, querySelectorAll: () => cards };
  const window = { innerWidth: 1280, addEventListener(_name, callback) { this.resize = callback; } };
  const source = readFileSync(new URL('../src/scripts/card-corners.js', import.meta.url), 'utf8').replaceAll('export function', 'function');
  runInNewContext(source + '\ninitCardCorners();', { window, document: { querySelectorAll: () => [gallery] } });
  const radii = index => cards[index].style.values.get('--card-corners');
  assert.equal(radii(1), '8px 18px 18px 8px');
  root.dataset.showcaseFiltered = 'true';
  cards[0].hidden = true;
  window.resize();
  assert.equal(radii(1), '18px 8px 8px 18px');
  assert.equal(radii(3), '8px 18px 18px 8px');
  window.innerWidth = 500;
  window.resize();
  assert.equal(radii(1), '18px 18px 8px 8px');
  assert.equal(radii(3), '8px 8px 18px 18px');
});

test('corner variables remain the reveal animation endpoint and keyboard-focus shape', () => {
  const card = readFileSync(new URL('../src/components/ShowcaseCard.astro', import.meta.url), 'utf8');
  assert(card.includes('initCardCorners();'));
  assert(card.indexOf('initCardCorners();') < card.indexOf('initShowcaseReveal();'));
  assert(card.includes('border-radius: var(--card-corners, 14px)'));
  assert(card.includes('62%, 100% { opacity: 1; transform: scale(1); border-radius: var(--card-corners, 14px)'));
});

test('the homepage four-card selection uses two columns on desktop and stacks on mobile', () => {
  const cards = Array.from({ length: 4 }, () => ({ hidden: false, classList: { contains: () => false }, style: { setProperty(key, value) { this[key] = value; } } }));
  const gallery = { classList: { contains: name => name === 'research-columns' }, closest: () => null, querySelectorAll: () => cards };
  const window = { innerWidth: 1440, addEventListener(_name, callback) { this.resize = callback; } };
  const source = readFileSync(new URL('../src/scripts/card-corners.js', import.meta.url), 'utf8').replaceAll('export function', 'function');
  runInNewContext(source + '\ninitCardCorners();', { window, document: { querySelectorAll: () => [gallery] } });
  assert.deepEqual(cards.map(card => card.style['--card-corners']), computeCardCorners(Array(4).fill(unit), 2));
  window.innerWidth = 500;
  window.resize();
  assert.deepEqual(cards.map(card => card.style['--card-corners']), computeCardCorners(Array(4).fill(unit), 1));
});
