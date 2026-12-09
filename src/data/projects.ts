export type Format = 'long' | 'short';
export type Niche = 'AI' | 'Finance' | 'Tech & B2B' | 'Podcast' | 'Storytelling';

export interface Project {
  slug: string;
  title: string;
  client: string;
  /** true until the client has agreed to be named on the site */
  clientPending?: boolean;
  /** Instagram or site link for the client, when known */
  clientUrl?: string;
  format: Format;
  orientation: 'h' | 'v';
  niche: Niche;
  language: string;
  duration: string;
  year: string;
  role: string;
  rolePending?: boolean;
  summary: string;
  did: string[];
  featured?: boolean;
  /** Hidden from the site until ready (e.g. waiting for an HD export) */
  draft?: boolean;
  /** YouTube video id: played from YouTube instead of hosted here */
  youtube?: string;
}

const all: Project[] = [
  {
    slug: 'your-ai-blueprint',
    title: 'Your AI Blueprint: Ship Ugly, Own the Audience',
    client: 'Vaibhav Sisinty',
    clientPending: true,
    clientUrl: 'https://www.instagram.com/vaibhavsisinty/',
    format: 'long',
    orientation: 'h',
    niche: 'AI',
    language: 'English',
    duration: '22:23',
    year: '2026',
    role: 'Edit',
    rolePending: true,
    summary:
      'A 22-minute story-led explainer: a founder who hit rock bottom, and the playbook for building an audience with AI. Long-form that has to hold attention from the first line to the last.',
    did: [
      'Story-first structure: the hook, the low point, the turnaround',
      'Motion graphics for tools and product names, kept clean',
      'Cinematic grade and pacing tuned for watch time',
    ],
    featured: true,
  },
  {
    slug: 'skt-podcast-youtube-secret',
    title: 'The SKT Podcast: the biggest secret to getting rich on YouTube',
    client: 'SKT Official',
    format: 'long',
    orientation: 'h',
    niche: 'Podcast',
    language: 'Hindi',
    duration: '1:08:21',
    year: '2025',
    role: 'Edit',
    rolePending: true,
    summary:
      'A full 68-minute Hindi podcast episode on what it really takes to earn big from YouTube. A long, two-person conversation cut so it stays easy to follow from start to finish.',
    did: ['Full-length episode edit, over an hour long', 'Two-camera interview cut for a natural flow', 'Hindi on-screen titles for key points'],
    youtube: '_ZI0K8R9mMQ',
  },
  {
    slug: 'maratha-history-story',
    draft: true, // only a 360p file so far; show again once the HD export arrives
    title: 'The battle of Palkhed, told as a story',
    client: 'SKT Official',
    format: 'long',
    orientation: 'h',
    niche: 'Storytelling',
    language: 'Hindi',
    duration: '5:53',
    year: '2025',
    role: 'Edit',
    rolePending: true,
    summary:
      'A Hindi history episode on the Marathas and the 1728 battle of Palkhed. The host on camera, cut together with maps, illustrated scenes and on-screen timelines so the story moves like a film.',
    did: ['Host A-roll cut with illustrated history scenes', 'Animated maps and a timeline for the battle', 'Bold Hindi titles for names and places'],
  },
  {
    slug: 'india-luxury-boom',
    title: "India's luxury boom, explained",
    client: 'Finance explainer',
    format: 'long',
    orientation: 'h',
    niche: 'Finance',
    language: 'English',
    duration: '0:55',
    year: '2026',
    role: 'Edit',
    summary:
      'India is adding millionaires faster than almost anywhere, while most people hold under $10,000. A data-led explainer cut in 4K, built to make the numbers land.',
    did: ['Data points turned into on-screen beats', '4K, 60fps master', 'Tight, under-a-minute pacing'],
    featured: true,
  },
  {
    slug: 'ai-briefing-agent',
    title: 'Build a daily AI briefing agent in minutes',
    client: 'AI tutorial',
    format: 'short',
    orientation: 'v',
    niche: 'AI',
    language: 'English',
    duration: '1:25',
    year: '2026',
    role: 'Edit',
    summary:
      'A step-by-step AI tutorial reel: describe the agent, connect the tools, get a 60-second brief every morning. Screen recordings and talking head cut together so nobody gets lost.',
    did: ['Screen-recording zooms that follow the cursor', 'Kinetic captions for every step', 'Hook in the first 2 seconds'],
    featured: true,
  },
  {
    slug: 'liquidity-pools-explained',
    title: 'Liquidity pools, explained simply',
    client: 'Crypto & finance',
    format: 'short',
    orientation: 'v',
    niche: 'Finance',
    language: 'English',
    duration: '1:05',
    year: '2026',
    role: 'Edit',
    summary:
      'A crypto concept most people scroll past, made simple: real interface footage, bold captions and cut-out graphics that explain one idea at a time.',
    did: ['Real product UI, not stock footage', 'Bold captions for sound-off viewing', 'Paper cut-out graphics'],
    featured: true,
  },
  {
    slug: 'millionaire-mindset',
    title: 'What separates the few from the rest',
    client: 'Business podcast',
    format: 'short',
    orientation: 'v',
    niche: 'Podcast',
    language: 'English',
    duration: '0:45',
    year: '2026',
    role: 'Edit',
    summary:
      'A podcast moment cut into a short that travels: punchy captions, animated illustrations and a clean speaker frame.',
    did: ['Pulled the strongest 45 seconds from a long episode', 'Animated illustrations on key words', 'Word-by-word captions'],
  },
  {
    slug: 'ai-subscriptions',
    title: 'Your AI subscriptions, sorted',
    client: 'Decoding AI',
    clientPending: true,
    clientUrl: 'https://www.instagram.com/decodingai.vs/',
    format: 'short',
    orientation: 'v',
    niche: 'AI',
    language: 'English',
    duration: '0:37',
    year: '2026',
    role: 'Edit',
    rolePending: true,
    summary:
      'An AI explainer shot outdoors and on screen: which AI tools are worth paying for, in under 40 seconds.',
    did: ['Outdoor A-roll mixed with screen captures', 'Clean subtitle style matched to the brand', 'Fast, informative pacing'],
  },
  {
    slug: 'whatsapp-partner-program',
    title: 'WhatsApp partner program launch',
    client: 'B2B event promo',
    format: 'short',
    orientation: 'v',
    niche: 'Tech & B2B',
    language: 'Hindi',
    duration: '1:30',
    year: '2025',
    role: 'Edit',
    summary:
      'A Hindi promo inviting agencies and resellers to an event on becoming an official WhatsApp partner. Three partner programs, explained clearly, with one call to action.',
    did: ['Editorial type layouts in Hindi and English', 'Torn-paper title cards for each program', 'One clear call to action at the end'],
  },
];

export const projects = all.filter((p) => !p.draft);

/**
 * Videos too big to ship with the site live on separate video hosting.
 * Set the env var to the hosted file's URL; locally it falls back to /public.
 */
const EXTERNAL_FULL: Record<string, string | undefined> = {
  'your-ai-blueprint': import.meta.env.PUBLIC_BLUEPRINT_VIDEO_URL,
};

/** Videos that live on YouTube: no hosted file, no hover preview. */
const YOUTUBE: Record<string, string> = Object.fromEntries(projects.filter((p) => p.youtube).map((p) => [p.slug, p.youtube!]));
export const youtubeEmbed = (id: string) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`;

export const media = (slug: string) => {
  const yt = YOUTUBE[slug];
  return {
    full: yt ? youtubeEmbed(yt) : EXTERNAL_FULL[slug] || `/media/${slug}/full.mp4`,
    preview: yt ? '' : `/media/${slug}/preview.mp4`,
    poster: `/media/${slug}/poster.jpg`,
    youtube: yt,
  };
};

/** "5:53" or "1:08:21" to seconds */
export const toSeconds = (d: string) => d.split(':').map(Number).reduce((a, n) => a * 60 + n, 0);

export const formatLabel: Record<Format, string> = { long: 'Long-form', short: 'Short-form' };
