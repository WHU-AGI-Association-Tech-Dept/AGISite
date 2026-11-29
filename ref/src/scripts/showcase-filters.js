import { updateCardCorners } from './card-corners.js';

export function initShowcaseFilters() {
  const root = document.querySelector('[data-showcase]');
  if (!root) return;
  const filters = root.querySelector('.showcase-filters');
  const empty = root.querySelector('[data-showcase-empty]');
  const buttons = [...root.querySelectorAll('[data-showcase-filter]')];
  const cards = [...root.querySelectorAll('[data-showcase-card]')];
  const selected = { type: '', edition: '' };

  const update = () => {
    root.dataset.showcaseFiltered = String(Object.values(selected).some(Boolean));
    let visible = 0;
    for (const element of cards) {
      element.hidden = !((!selected.type || element.dataset.type === selected.type) && (!selected.edition || element.dataset.edition === selected.edition));
      if (!element.hidden) visible++;
    }
    for (const button of buttons) button.setAttribute('aria-pressed', String(selected[button.dataset.showcaseFilter] === button.dataset.value));
    for (const key of Object.keys(selected)) {
      const index = buttons.filter(button => button.dataset.showcaseFilter === key).findIndex(button => button.dataset.value === selected[key]);
      root.style.setProperty(`--filter-${key}-index`, String(index));
    }
    empty.hidden = visible !== 0;
    updateCardCorners(root);
  };

  for (const button of buttons) button.addEventListener('click', () => {
    const key = button.dataset.showcaseFilter;
    selected[key] = selected[key] === button.dataset.value ? '' : button.dataset.value;
    update();
  });
  update();
  filters.hidden = false;
}
