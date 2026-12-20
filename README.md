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
3. Project: Amor a Primera Call
4. Photos (shows 12 photos; "Ver todas" opens all 46)
5. Teatro: Madres and Me lo dijeron mil veces
6. Contact (centered footer)

Everything is in `app/page.tsx`, with its styles in `app/page.module.css`.

## Where the content is

| What | Where |
| --- | --- |
| Email, Instagram, Google tag | `content/site.ts` |
| Videos (Reel, Amor a Primera Call) and plays | `content/projects.ts` |
| Image list with sizes | `content/images.ts` |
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
