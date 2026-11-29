export function computeCardCorners(spans, columns) {
  if (!Number.isInteger(columns) || columns < 1) throw new RangeError('Invalid gallery column count');
  const grid = [], placements = [];
  let cursor = 0;
  for (const { width, height } of spans) {
    if (!Number.isInteger(width) || width < 1 || width > columns || !Number.isInteger(height) || height < 1) throw new RangeError('Invalid card span');
    while (true) {
      const y = Math.floor(cursor / columns), x = cursor % columns;
      const fits = x + width <= columns && Array.from({ length: height }, (_, dy) =>
        Array.from({ length: width }, (_, dx) => !grid[y + dy]?.[x + dx]).every(Boolean)).every(Boolean);
      if (fits) {
        for (let dy = 0; dy < height; dy++) {
          grid[y + dy] ??= [];
          for (let dx = 0; dx < width; dx++) grid[y + dy][x + dx] = true;
        }
        placements.push({ x, y, width, height });
        cursor += width;
        break;
      }
      cursor++;
    }
  }
  const occupied = (x, y) => Boolean(grid[y]?.[x]);
  return placements.map(({ x, y, width, height }) => {
    const right = x + width - 1, bottom = y + height - 1;
    const corner = (a, b) => !a && !b ? 18 : 8;
    return [corner(occupied(x, y - 1), occupied(x - 1, y)),
      corner(occupied(right, y - 1), occupied(right + 1, y)),
      corner(occupied(right, bottom + 1), occupied(right + 1, bottom)),
      corner(occupied(x, bottom + 1), occupied(x - 1, bottom))].map(value => `${value}px`).join(' ');
  });
}

export function updateCardCorners(scope = document) {
  for (const gallery of scope.querySelectorAll('.research-columns, .showcase-grid, .campus-news-grid')) {
    const news = gallery.classList.contains('campus-news-grid');
    const pair = gallery.classList.contains('campus-news-pair') || gallery.classList.contains('research-columns');
    const columns = window.innerWidth <= 760 ? 1 : window.innerWidth <= 1100 || pair ? 2 : 3;
    const filtered = gallery.closest('[data-showcase]')?.dataset.showcaseFiltered === 'true';
    const cards = [...gallery.querySelectorAll(news ? '.campus-story' : '.work-card')].filter(card => !card.hidden);
    const spans = cards.map(card => ({
      width: !news && columns === 3 && !filtered && card.classList.contains('work-card-horizontal') ? 2
        : news && !pair && columns === 2 && card.classList.contains('campus-story-lead') ? 2 : 1,
      height: !news && columns === 3 && !filtered && card.classList.contains('work-card-portrait') ? 2 : 1,
    }));
    const corners = computeCardCorners(spans, columns);
    cards.forEach((card, index) => card.style.setProperty('--card-corners', corners[index]));
  }
}

export function initCardCorners() {
  updateCardCorners();
  window.addEventListener('resize', () => updateCardCorners());
}
