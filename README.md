# Website Mechi Oliverio

The new version of [mechioliverio.com](https://mechioliverio.com), moved from WordPress to Next.js (App Router).

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Where things are

| What | Where |
| --- | --- |
| Email, Instagram, menu, Google tag | `content/site.ts` |
| Projects (synopsis, video, credits, ficha técnica, photos) | `content/projects.ts` |
| Image list with sizes | `content/images.ts` |
| Optimized images | `public/images/` (WebP, at most 2000 px) |
| About video (replaces the 19 MB GIF) | `public/video/about.mp4` |
| Old WordPress addresses → new ones | `next.config.ts` (`redirects`) |

### Routes

`/` portada with a slideshow · `/about` · `/reel` · `/projects` and `/projects/[slug]` · `/photos` · `/contact`

### Adding a project

1. Add an entry to `projects` in `content/projects.ts`.
2. Add it to the Projects menu in `content/site.ts`.
3. If it has photos, put them in `public/images/<slug>/` and add them to `content/images.ts` with their `width` and `height`.

### Images

Next.js serves every image in AVIF/WebP at the size each screen needs. Even so, export new photos at 2000 px or less to keep the repo light.
