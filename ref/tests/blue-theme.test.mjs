import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';

const layout = readFileSync(new URL('../src/layouts/Layout.astro', import.meta.url), 'utf8');
const css = readFileSync(new URL('../src/styles/global.css', import.meta.url), 'utf8');

test('all pages use blue without a picker or saved palette overrides', () => {
  assert(css.includes('--accent: #082d45;'));
  assert(layout.includes('<meta name="theme-color" content="#082d45" />'));
  assert(!layout.includes('ThemePicker'));
  assert(!layout.includes('localStorage'));
  assert(!css.includes('data-theme'));
  assert(!existsSync(new URL('../src/components/ThemePicker.astro', import.meta.url)));
});

test('the blue accent supports white text with at least 7:1 contrast', () => {
  const color = css.match(/--accent:\s*(#[0-9a-f]{6})/i)[1];
  const rgb = color.slice(1).match(/../g).map(hex => parseInt(hex, 16) / 255).map(c => c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4);
  const luminance = rgb[0] * .2126 + rgb[1] * .7152 + rgb[2] * .0722;
  assert(1.05 / (luminance + .05) >= 7);
});

test('discarded ornaments stay absent and new editorial cards use rounded corners', () => {
  const home = readFileSync(new URL('../src/pages/index.astro', import.meta.url), 'utf8');
  assert(!css.includes('.programme-card::before'));
  assert(!css.includes('border-top: 4px'));
  assert(!home.includes('showcase-index'));
  for (const [, radius] of css.matchAll(/border-radius\s*:\s*([^;}]+)/g)) assert(['0', '14px'].includes(radius.trim()));
  const card = readFileSync(new URL('../src/components/ShowcaseCard.astro', import.meta.url), 'utf8');
  assert(card.includes('border-radius: var(--card-corners, 14px)'));
  assert(card.includes('overflow: hidden'));
});

test('card photos stay rounded while full-bleed banners and article images keep square corners', () => {
  const photoRule = css.match(/\.academic-column > img,([^{}]+)\{([^}]+)\}/);
  assert(photoRule[1].includes('.work-photograph > img'));
  assert(!photoRule[1].includes('.prose img'));
  assert(photoRule[2].includes('border-radius: 14px'));
  assert(!/\b(?:width|height|object-fit)\s*:/.test(photoRule[2]));
  const frameRule = css.match(/\.campus-story,([^{}]+)\{([^}]+)\}/);
  for (const selector of ['.member-card', '.sponsor-card', '.download-card', '.work-resources']) assert(frameRule[1].includes(selector));
  assert(!frameRule[1].includes('.institution-cover'));
  assert(!frameRule[1].includes('.showcase-panorama'));
  assert(frameRule[2].includes('border-radius: 14px'));
  assert(frameRule[2].includes('overflow: hidden'));
  assert(!photoRule[1].includes('logo'));
  assert(!photoRule[1].includes('partner-names'));
  const motion = readFileSync(new URL('../src/styles/home-motion.css', import.meta.url), 'utf8');
  const square = css.match(/\.institution-cover,([^{}]+)\{([^}]+)\}/);
  for (const selector of ['.showcase-panorama', '.article-cover > img', '.prose img']) assert(square[1].includes(selector));
  assert(square[2].includes('border-radius: 0'));
  assert(motion.includes('clip-path: inset(0 var(--panorama-inset, 5%))'));
  assert(!motion.includes('round 14px'));
});
