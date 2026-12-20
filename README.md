# Website Mechi Oliverio

[mechioliverio.com](https://mechioliverio.com): a single page in Next.js (App Router), with no menu, built to load fast.

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Page order

1. Portada: photo slideshow with the name
2. Reel
3. About: text and video; "Ver más" opens Experience, Training and Languages
4. Project: Amor a Primera Call
5. Photos: a grid with full rows (order and sizes in `content/gallery.ts`); 8 photos, "Ver más" loads the other 38 and "Ver menos" hides them again
6. Teatro: Madres and Me lo dijeron mil veces
7. Contact: centered footer with mail and Instagram

Each section starts with a small header ("01 — Reel" … "05 — Teatro") and backgrounds alternate white / cream. Everything is in `app/page.tsx`, with its styles in `app/page.module.css`.

## Where the content is

| What | Where |
| --- | --- |
| Email, Instagram, Google tag | `content/site.ts` |
| Videos (Reel, Amor a Primera Call) and plays | `content/projects.ts` |
| About text and CV | `content/about.ts` |
| Image list with sizes | `content/images.ts` |
| Photos order and tile sizes | `content/gallery.ts` |
| Optimized images | `public/images/` (WebP, at most 2000 px) |
| Old addresses → page sections | `next.config.ts` (`redirects`) |

## Performance

- The page is fully static.
- The first photo of the portada is preloaded. The rest of the slideshow and all the photos load only when they are about to be seen.
- Next.js serves each image in AVIF/WebP at the size each screen needs.
- YouTube videos show only the thumbnail until someone clicks play.
- The photo viewer is downloaded only the first time a photo is opened.
- Inter is served from the site itself through `next/font`, with no request to Google Fonts.
- Google Analytics (GT-NNV7PCFB) loads after the page.

Export new photos at 2000 px or less before adding them to `public/images/`.
