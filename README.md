# jakubrasken.com

Portfolio website for **Jakub "Rasken" Raška** — built with [Astro](https://astro.build) for maximum static performance (self-hosted WOFF2 fonts, build-time AVIF/WebP image optimization, zero framework runtime JS) and hosted on GitHub Pages.

## Local Development

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # Production build into dist/
npm run preview   # Preview production build locally
npm run deploy    # Build and publish dist/ to the gh-pages branch
```

## Where to Edit Content

- `src/data/site.ts` — Site metadata, stats, navigation, social links, about bio/services/experiences, and archive gallery
- `src/data/projects.ts` — All case studies (`/ikaros/`, `/gypri-dilna/`, `/geschieden/`, `/h23/`)
- `src/styles/global.css` — Color tokens, typography scale, and responsive layout helpers
- `public/CNAME` — Custom domain (`jakubrasken.com`)
