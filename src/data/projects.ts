export type Format = 'long' | 'short';
export type Niche = 'AI' | 'Finance' | 'Tech & B2B' | 'Podcast';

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
}

export const projects: Project[] = [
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
    slug: 'india-luxury-boom',
    title: "India's luxury boom, explained",
    client: 'Finance explainer',
    format: 'short',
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

/**
 * Videos too big to ship with the site live on separate video hosting.
 * Set the env var to the hosted file's URL; locally it falls back to /public.
 */
const EXTERNAL_FULL: Record<string, string | undefined> = {
  'your-ai-blueprint': import.meta.env.PUBLIC_BLUEPRINT_VIDEO_URL,
};

export const media = (slug: string) => ({
  full: EXTERNAL_FULL[slug] || `/media/${slug}/full.mp4`,
  preview: `/media/${slug}/preview.mp4`,
  poster: `/media/${slug}/poster.jpg`,
});

export const formatLabel: Record<Format, string> = { long: 'Long-form', short: 'Short-form' };
