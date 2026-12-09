import { SITE } from './site';
import { projects, media, formatLabel, toSeconds, type Project } from './projects';

/** Structured data (JSON-LD) for search engines and AI answer engines. */

const abs = (p: string) => (p.startsWith('http') ? p : new URL(p, SITE.url).href);
const ORG_ID = `${SITE.url}/#org`;
const PERSON_ID = `${SITE.url}/about/#atharva`;
const SITE_ID = `${SITE.url}/#website`;
/** Date the videos were published on videophic.com. */
const PUBLISHED = '2026-12-08';

const iso = (d: string) => {
  const t = toSeconds(d);
  const h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), s = t % 60;
  return `PT${h ? `${h}H` : ''}${m}M${s}S`;
};
const lang = (l: string) => (l === 'Hindi' ? 'hi' : 'en');

export const person = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Atharva Pal',
  jobTitle: 'Video editor',
  worksFor: { '@id': ORG_ID },
  url: `${SITE.url}/about/`,
  image: abs('/brand/atharva.jpg'),
  email: `mailto:${SITE.email}`,
  sameAs: Object.values(SITE.socials),
  knowsAbout: ['Video editing', 'Short-form video', 'YouTube long-form editing', 'Podcast clips', 'Scriptwriting', 'Motion graphics'],
};

export const organization = {
  '@type': 'ProfessionalService',
  '@id': ORG_ID,
  name: SITE.name,
  url: `${SITE.url}/`,
  logo: abs('/icon-512.png'),
  image: abs('/media/sizzle/poster.jpg'),
  description: SITE.description,
  slogan: 'Video editing that brings you clients, not just views.',
  founder: { '@id': PERSON_ID },
  email: SITE.email,
  telephone: `+${SITE.whatsapp}`,
  areaServed: [{ '@type': 'Country', name: 'India' }, 'Worldwide'],
  knowsLanguage: ['en', 'hi'],
  sameAs: Object.values(SITE.socials),
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    telephone: `+${SITE.whatsapp}`,
    email: SITE.email,
    availableLanguage: ['English', 'Hindi'],
    url: `${SITE.url}/contact/`,
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Video editing services',
    itemListElement: [
      ['Instagram Reels and YouTube Shorts editing', 'Short-form edits for founders and personal brands, built around the first 2 seconds.'],
      ['YouTube long-form editing', 'Story-led long-form edits with motion graphics, b-roll and pacing for retention.'],
      ['Podcast clips', 'Turning long podcast episodes into short clips for Reels, Shorts and LinkedIn.'],
      ['Scriptwriting for video', 'Scripts written before the edit, so the video says one clear thing.'],
    ].map(([name, description]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name, description, provider: { '@id': ORG_ID } } })),
  },
};

export const website = {
  '@type': 'WebSite',
  '@id': SITE_ID,
  name: SITE.name,
  url: `${SITE.url}/`,
  publisher: { '@id': ORG_ID },
  inLanguage: 'en',
};

export const crumbs = (items: [string, string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })),
});

export const video = (p: Project) => {
  const m = media(p.slug);
  return {
    '@type': 'VideoObject',
    '@id': `${SITE.url}/work/${p.slug}/#video`,
    name: p.title,
    description: p.summary,
    thumbnailUrl: [abs(m.poster)],
    uploadDate: PUBLISHED,
    duration: iso(p.duration),
    ...(m.youtube ? { embedUrl: `https://www.youtube.com/embed/${m.youtube}`, url: `https://www.youtube.com/watch?v=${m.youtube}` } : { contentUrl: abs(m.full), embedUrl: `${SITE.url}/work/${p.slug}/` }),
    inLanguage: lang(p.language),
    genre: `${formatLabel[p.format]} · ${p.niche}`,
    creator: { '@id': PERSON_ID },
    publisher: { '@id': ORG_ID },
  };
};

export const workList = {
  '@type': 'ItemList',
  name: 'Videophic portfolio',
  itemListElement: projects.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE.url}/work/${p.slug}/`, name: p.title })),
};

/** Wrap nodes in one @graph document. */
export const graph = (...nodes: object[]) => JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes });
