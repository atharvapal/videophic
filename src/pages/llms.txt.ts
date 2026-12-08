import type { APIRoute } from 'astro';
import { SITE } from '../data/site';
import { projects, formatLabel } from '../data/projects';
import { services } from '../data/services';

/** Plain-text summary for AI answer engines (llmstxt.org). Generated from site data. */
export const GET: APIRoute = () => {
  const u = (p: string) => new URL(p, SITE.url).href;
  const work = projects
    .map((p) => `- [${p.title}](${u(`/work/${p.slug}/`)}): ${formatLabel[p.format]}, ${p.niche}, ${p.language}, ${p.duration}. ${p.summary}`)
    .join('\n');
  const svc = services.map((s) => `- [${s.name}](${u(`/services/${s.slug}/`)}): ${s.description}`).join('\n');
  const body = `# Videophic

> Videophic is a video editing service led by Atharva Pal, based in India and working with clients anywhere. It edits Instagram Reels, YouTube Shorts, YouTube long-form videos and podcast clips for founders, coaches and personal brands in AI, tech, finance and podcasts. The focus is videos that bring in clients, not just views.

## Key facts

- Editor: Atharva Pal, self-taught, editing professionally since 2020 for creators and marketing agencies.
- Services: short-form editing (Reels, Shorts), YouTube long-form editing, podcast clips, scriptwriting before the edit.
- Speed: first edit of a short video is usually delivered within 24 hours of the script being approved.
- Languages: English and Hindi.
- Pricing: quoted per project after a short call. Not listed publicly.
- How to hire: WhatsApp +${SITE.whatsapp} or the form at ${u('/contact/')}, or email ${SITE.email}.
- Clients include Vaibhav Sisinty, Decoding AI and SKT Official.

## Services

${svc}

## Pages

- [Home](${u('/')}): what Videophic does, featured work, process and who it is for.
- [Services](${u('/services/')}): all editing services.
- [Work](${u('/work/')}): full portfolio of edits, filterable by format and niche.
- [Process](${u('/process/')}): the five steps from first call to final cut, plus FAQs.
- [About](${u('/about/')}): Atharva Pal's background and editing principles.
- [Contact](${u('/contact/')}): requirements form that opens WhatsApp.

## Work

${work}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
