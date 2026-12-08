# Videophic website

Multi-page Astro site for Videophic (Atharva Pal, video editor).

## Run it
Needs Node 22.23.4+ (Homebrew node 26 works).

    npm install
    npm run dev        # http://localhost:4321
    npm run build      # static output in dist/

## Where things live
- `src/data/site.ts`: WhatsApp number, email, form endpoint, socials
- `src/data/projects.ts`: every portfolio video (title, client, niche, summary, "what we did")
- `public/media/<slug>/`: `full.mp4` (with sound), `preview.mp4` (6s muted loop), `poster.jpg`
- `public/media/sizzle/`: hero montage loop

## Before launch
Dashed amber "confirm" tags mark claims that still need Atharva's or a client's OK.
Remove them by confirming, then add `class="launch"` to `<body>` in `src/layouts/Base.astro` to hide any leftovers.

## Adding a video
1. Encode: full (720p, H.264, AAC, +faststart), 6s muted preview, poster jpg into `public/media/<slug>/`
2. Add an entry to `src/data/projects.ts`

## Long-form video (hosted separately)

`public/media/your-ai-blueprint/full.mp4` (105 MB) is too big for Vercel Hobby and GitHub, so it is git-ignored and Vercel-ignored.
Upload it to video hosting (Bunny, Cloudflare R2, etc.), then set `PUBLIC_BLUEPRINT_VIDEO_URL` to its URL in the Vercel project's environment variables and redeploy.
The poster and 6s preview loop stay on the site. Locally, the file in `public/` is used when the variable is unset.
