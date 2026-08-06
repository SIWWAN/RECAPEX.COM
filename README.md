# Recapex — pixel-close recreation

An educational recreation of https://www.recapex.com built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Running it

This machine didn't have Node.js installed, so a local copy was downloaded into `.tools/node` for this session. To run the project:

```bash
export PATH="$(pwd)/.tools/node/bin:$PATH"
npm run dev
```

Then open http://localhost:3000.

If you'd rather use your own Node.js (v20+) install, just delete `.tools/` and run `npm install && npm run dev` normally.

## Structure

- `src/app/` — one route per page (`/`, `/services`, `/team`, `/inspiration`, `/nordic-facts`, `/contact`), each composing shared components.
- `src/components/` — one component per section (Navigation, Hero, About, Services, FeatureSplit, Contact, Footer, etc.), each a standalone, reusable file.
- `public/images/` — real assets pulled from the live site (photos, logos, decorative shapes), used as local files instead of hotlinking.

## Notes on fidelity

Colors, type scale, spacing, and copy were taken directly from the live site's HTML/CSS rather than eyeballed. A few interaction details (Webflow's exact IX2 hover-timeline JSON) aren't recoverable from static markup, so hover/entrance animations are close functional equivalents (built with Tailwind transitions + Framer Motion) rather than byte-identical replays.
