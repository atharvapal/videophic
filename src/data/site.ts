export const SITE = {
  name: 'Videophic',
  url: 'https://www.videophic.com',
  description:
    'Video editing for founders and personal brands in AI, tech, finance and podcasts. Scripted, edited and delivered fast, built to bring in clients, not just views.',
  whatsapp: '918726015236',
  email: 'atharvapal6@gmail.com',
  socials: {
    instagram: 'https://www.instagram.com/atharvapal6',
    linkedin: 'https://www.linkedin.com/in/atharva-pal-9721901b5',
    x: 'https://twitter.com/atharvapal6',
  },
};

/**
 * The requirements every enquiry should carry. It's pre-filled into WhatsApp,
 * so the client answers inside the chat and Atharva gets a usable brief, with no form.
 */
export const REQUIREMENTS = [
  'Name:',
  'Page / channel link:',
  'What I need (reels / YouTube / podcast clips / other):',
  'How many videos per month:',
  'Script needed? (yes / no):',
  'When I need the first one:',
].join('\n');

export function brief(opening: string) {
  return `${opening}\n\n${REQUIREMENTS}`;
}

/** WhatsApp deep link. By default the message opens with the requirements template. */
export function wa(message = brief("Hi Atharva, I found Videophic and I'd like to discuss a video project.")) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}
