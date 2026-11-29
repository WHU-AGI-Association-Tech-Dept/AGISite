import { archiveItems, showcases } from './site';

const covers: Record<string, string> = {
  'example-1': '/images/placeholder-1.svg',
  'example-2': '/images/placeholder-2.svg',
  'example-3': '/images/placeholder-3.svg',
  'example-4': '/images/placeholder-4.svg',
  'example-5': '/images/placeholder-5.svg',
  'example-6': '/images/placeholder-1.svg',
};

const layouts: Record<string, string> = {
  'example-1': 'horizontal', 'example-2': 'portrait', 'example-4': 'horizontal',
};

export const showcaseEntries = showcases.map(item => {
  const event = archiveItems.find(event => event.reportSlug === item.reportSlug);
  if (!event || !covers[item.id]) throw new Error(`Missing archive or image for ${item.id}`);
  return { ...item, edition: event.edition, eventDate: event.date, venue: event.venue, eventSlug: event.slug, cover: covers[item.id], coverAlt: item.title, cardLayout: layouts[item.id] || 'standard', coverStyle: '' };
});

export type ShowcaseEntry = (typeof showcaseEntries)[number];
