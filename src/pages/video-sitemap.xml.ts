import type { APIRoute } from 'astro';
import { SITE } from '../data/site';
import { projects, media, toSeconds } from '../data/projects';

/** Google video sitemap: one entry per case study page. */
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const abs = (p: string) => (p.startsWith('http') ? p : new URL(p, SITE.url).href);

export const GET: APIRoute = () => {
  const items = projects.map((p) => {
    const m = media(p.slug);
    return `  <url>
    <loc>${SITE.url}/work/${p.slug}/</loc>
    <video:video>
      <video:thumbnail_loc>${abs(m.poster)}</video:thumbnail_loc>
      <video:title>${esc(p.title)}</video:title>
      <video:description>${esc(p.summary)}</video:description>
      ${m.youtube ? `<video:player_loc>${esc(`https://www.youtube.com/embed/${m.youtube}`)}</video:player_loc>` : `<video:content_loc>${esc(abs(m.full))}</video:content_loc>`}
      <video:duration>${toSeconds(p.duration)}</video:duration>
      <video:publication_date>2026-12-08</video:publication_date>
      <video:family_friendly>yes</video:family_friendly>
    </video:video>
  </url>`;
  }).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${items}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
