import { projects, type Project } from './projects';

export interface Service {
  slug: string;
  name: string;
  /** Page <title>, written for what people search */
  seoTitle: string;
  description: string;
  h1: string;
  accent: string;
  lede: string;
  forWho: string[];
  included: string[];
  turnaround: string;
  faqs: [string, string][];
  work: (p: Project) => boolean;
  ask: string;
}

export const services: Service[] = [
  {
    slug: 'reels-shorts-editing',
    name: 'Reels & Shorts editing',
    seoTitle: 'Instagram Reels & YouTube Shorts Editing for Founders',
    description:
      'Instagram Reels and YouTube Shorts edited for founders and personal brands in AI, tech and finance. Script, hook, captions and motion graphics, first edit in 24 hours.',
    h1: 'Reels and Shorts that',
    accent: 'bring in clients',
    lede: 'Short-form edits for founders, coaches and personal brands. Every Reel is built around the first 2 seconds and one clear message, so the right person watches to the end and messages you.',
    forWho: [
      'Founders and coaches posting on Instagram, YouTube Shorts or LinkedIn',
      'Personal brands in AI, tech, finance and business',
      'Creators who want a steady flow of Reels every month',
    ],
    included: [
      'Script or hook rewrite before editing',
      'Captions styled for silent viewing',
      'Motion graphics, b-roll and sound design',
      'Formats for Reels, Shorts and LinkedIn',
      'Watermarked preview, then the clean file',
    ],
    turnaround: 'First edit of a 90-second Reel within 24 hours of the script being approved.',
    faqs: [
      ['How many Reels can you edit a month?', 'Anything from a single trial Reel to a monthly batch of 12 or more. Most personal brands start with 4 to 8 a month.'],
      ['Do I need to send a script?', 'No. Scripting is part of the work. If you have a script, we tighten it for the hook and pacing.'],
      ['Can you edit Reels in Hindi?', 'Yes. We edit in Hindi, English and mixed-language.'],
      ['How much does a Reel cost?', 'Every project gets its own quote based on length, scripting and motion graphics. Send the brief on WhatsApp and you get a number quickly.'],
    ],
    work: (p) => p.format === 'short',
    ask: "Hi Atharva, I'm looking for someone to edit Reels / Shorts for my brand.",
  },
  {
    slug: 'youtube-video-editing',
    name: 'YouTube video editing',
    seoTitle: 'YouTube Video Editing for Long-form Creators & Founders',
    description:
      'Long-form YouTube editing for founders and creators: story structure, pacing for retention, motion graphics and b-roll. Edited by Videophic for AI and business channels.',
    h1: 'Long-form YouTube that',
    accent: 'holds attention',
    lede: 'Story-led long-form edits for founders and creators. We cut for retention: a strong open, a clear structure, and motion graphics only where they help the viewer understand.',
    forWho: [
      'Founders and experts running a YouTube channel',
      'Interview, explainer and storytelling formats',
      'Channels in AI, tech, finance and business, in English or Hindi',
    ],
    included: [
      'Story structure and script tightening',
      'Pacing and cuts for audience retention',
      'Motion graphics, b-roll, music and sound design',
      'Chapters and Shorts cut from the long-form, on request',
      'Watermarked preview, then the clean file',
    ],
    turnaround: 'Agreed upfront based on length. You always see a preview before the final file.',
    faqs: [
      ['How long can the video be?', 'We have edited long-form up to and beyond 20 minutes, like the 22-minute story-led explainer in our work.'],
      ['Can you also cut Shorts from my long-form?', 'Yes. Cutting Reels and Shorts from a long-form video is a common add-on.'],
      ['Do you work on Hindi YouTube channels?', 'Yes. We have edited long-form storytelling in Hindi as well as English.'],
      ['How do you charge for YouTube editing?', 'Per project, based on length and how much motion graphics it needs. Send the details on WhatsApp for a quote.'],
    ],
    work: (p) => p.format === 'long',
    ask: "Hi Atharva, I'm looking for someone to edit long-form YouTube videos.",
  },
  {
    slug: 'podcast-clip-editing',
    name: 'Podcast clip editing',
    seoTitle: 'Podcast Clip Editing: Turn Episodes into Reels & Shorts',
    description:
      'Turn long podcast episodes into short clips for Instagram Reels, YouTube Shorts and LinkedIn. Videophic picks the moments, adds captions and edits for the hook.',
    h1: 'Podcast episodes, cut into',
    accent: 'clips people share',
    lede: 'One episode can feed your page for weeks. We find the moments that stand on their own, open on the strongest line, and caption them so they work without sound.',
    forWho: [
      'Podcasters and founders with interview shows',
      'Business, mindset, AI and finance podcasts',
      'Anyone sitting on hours of recorded conversations',
    ],
    included: [
      'Picking the strongest moments from the episode',
      'Hook-first cuts with captions',
      'Vertical reframing for Reels and Shorts',
      'Speaker titles, b-roll and sound clean-up',
      'Watermarked preview, then the clean files',
    ],
    turnaround: 'Clips usually start coming back within 24 hours of receiving the episode.',
    faqs: [
      ['How many clips can you get from one episode?', 'It depends on the episode, but a strong 45 to 60 minute conversation usually gives several clips that stand on their own.'],
      ['Do you need the raw camera files?', 'The best quality comes from the original recordings, but we can also work from the final episode file.'],
      ['Can you choose the clips for me?', 'Yes. Picking the moments is part of the work. You can also send timestamps if you already know what you want.'],
      ['How is podcast clipping priced?', 'Per project or as a monthly batch. Send your episode details on WhatsApp for a quote.'],
    ],
    work: (p) => p.niche === 'Podcast' || p.format === 'short',
    ask: "Hi Atharva, I'd like clips cut from my podcast episodes.",
  },
];

export const serviceWork = (s: Service) => {
  const list = projects.filter(s.work);
  // podcast page: podcast work first
  return s.slug === 'podcast-clip-editing' ? [...list.filter((p) => p.niche === 'Podcast'), ...list.filter((p) => p.niche !== 'Podcast')].slice(0, 4) : list.slice(0, 6);
};
