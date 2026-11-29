import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';
import test from 'node:test';

const read = file => readFileSync(new URL(`../src/${file}`, import.meta.url), 'utf8');
const data = JSON.parse(runInNewContext(read('data/site.ts').replaceAll('export const ', 'const ') + '\nJSON.stringify({showcases, archiveItems})'));
const script = read('scripts/showcase-filters.js').replace(/^import .+$/gm, '').replace('export function', 'function');

function mount() {
  const makeButton = (key, value) => ({
    dataset: { showcaseFilter: key, value }, attributes: {},
    setAttribute(name, value) { this.attributes[name] = value; },
    addEventListener(_event, handler) { this.click = handler; },
  });
  const cards = data.showcases.map(work => ({
    hidden: false, dataset: { type: work.type, edition: data.archiveItems.find(event => event.reportSlug === work.reportSlug).edition },
  }));
  const buttons = [
    ...['', ...new Set(cards.map(card => card.dataset.type))].map(value => makeButton('type', value)),
    ...['', ...new Set(cards.map(card => card.dataset.edition))].map(value => makeButton('edition', value)),
    makeButton('edition', '示例一'),
  ];
  const filters = { hidden: true }, empty = {};
  const elements = { '.showcase-filters': filters, '[data-showcase-empty]': empty };
  const root = { dataset: {}, style: { values: new Map(), setProperty(key, value) { this.values.set(key, value); } }, querySelector: selector => elements[selector], querySelectorAll: selector => selector === '[data-showcase-filter]' ? buttons : cards };
  const cornerUpdates = [];
  runInNewContext(script + '\ninitShowcaseFilters();', { document: { querySelector: () => root }, updateCardCorners: scope => cornerUpdates.push(scope) });
  const click = (key, value) => buttons.find(button => button.dataset.showcaseFilter === key && button.dataset.value === value).click();
  return { root, cards, buttons, filters, cornerUpdates, visible: () => cards.filter(card => !card.hidden).length, empty, click };
}

test('type and group filters intersect, show an empty state, and reset', () => {
  const state = mount();
  assert.equal(state.filters.hidden, false);
  assert.equal(state.visible(), data.showcases.length);
  assert.equal(state.root.dataset.showcaseFiltered, 'false');
  state.click('type', '类别一');
  assert.equal(state.visible(), 2);
  state.click('edition', '示例一');
  assert.equal(state.visible(), 0);
  assert.equal(state.empty.hidden, false);
  state.click('type', '');
  assert.equal(state.visible(), 3);
  state.click('edition', '');
  assert.equal(state.visible(), data.showcases.length);
  assert.equal(state.empty.hidden, true);
  assert.equal(state.root.dataset.showcaseFiltered, 'false');
  assert(state.cornerUpdates.every(scope => scope === state.root));
});

test('card tags share filter state and toggle off on the second click', () => {
  const state = mount();
  state.buttons.at(-1).click();
  assert.equal(state.visible(), 3);
  assert(state.buttons.filter(button => button.dataset.showcaseFilter === 'edition' && button.dataset.value === '示例一').every(button => button.attributes['aria-pressed'] === 'true'));
  assert.equal(state.root.style.values.get('--filter-edition-index'), '2');
  state.buttons.at(-1).click();
  assert.equal(state.visible(), data.showcases.length);
  assert.equal(state.root.style.values.get('--filter-edition-index'), '0');
});

test('pages without a gallery are a safe no-op', () => {
  runInNewContext(script + '\ninitShowcaseFilters();', { document: { querySelector: () => null } });
});
