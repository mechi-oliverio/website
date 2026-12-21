// Generated from the optimized images in public/images (width and height in px).
export type SiteImage = {
  src: string;
  width: number;
  height: number;
  /**
   * Where to keep the photo when it is cropped (CSS object-position), so the
   * face stays in view on narrow screens. Defaults to the center.
   */
  focus?: string;
};

// Horizontal photos shown full screen: on a phone only the middle quarter of
// each one fits, so each sets the point that stays in view.
export const homeImages: SiteImage[] = [
  { src: "/images/home/01.webp", width: 1920, height: 1080, focus: "50% 50%" },
  { src: "/images/home/02.webp", width: 1920, height: 1080, focus: "66% 50%" },
  { src: "/images/home/03.webp", width: 1920, height: 1080, focus: "36% 50%" },
  { src: "/images/home/04.webp", width: 1920, height: 1080, focus: "64% 50%" },
];

// Newest first (WordPress upload date). The order on the page is in content/gallery.ts.
export const photoImages: SiteImage[] = [
  { src: "/images/photos/01.webp", width: 1080, height: 1350 },
  { src: "/images/photos/02.webp", width: 1080, height: 1350 },
  { src: "/images/photos/04.webp", width: 1080, height: 1350 },
  { src: "/images/photos/03.webp", width: 1080, height: 1350 },
  { src: "/images/photos/29.webp", width: 1080, height: 1350 },
  { src: "/images/photos/21.webp", width: 1080, height: 1350 },
  { src: "/images/photos/35.webp", width: 1920, height: 1080 },
  { src: "/images/photos/20.webp", width: 1920, height: 1080 },
  { src: "/images/photos/30.webp", width: 1920, height: 1080 },
  { src: "/images/photos/09.webp", width: 2000, height: 1600 },
  { src: "/images/photos/40.webp", width: 2000, height: 1600 },
  { src: "/images/photos/32.webp", width: 2000, height: 1600 },
  { src: "/images/photos/42.webp", width: 1080, height: 1350 },
  { src: "/images/photos/18.webp", width: 1080, height: 1350 },
  { src: "/images/photos/15.webp", width: 1080, height: 1350 },
  { src: "/images/photos/12.webp", width: 1080, height: 1350 },
  { src: "/images/photos/17.webp", width: 1080, height: 1350 },
  { src: "/images/photos/14.webp", width: 1080, height: 1350 },
  { src: "/images/photos/16.webp", width: 1334, height: 2000 },
  { src: "/images/photos/08.webp", width: 1350, height: 1080 },
  { src: "/images/photos/10.webp", width: 1080, height: 1350 },
  { src: "/images/photos/11.webp", width: 1080, height: 1350 },
  { src: "/images/photos/19.webp", width: 1080, height: 1350 },
  { src: "/images/photos/43.webp", width: 1334, height: 2000 },
  { src: "/images/photos/41.webp", width: 1334, height: 2000 },
  { src: "/images/photos/33.webp", width: 1334, height: 2000 },
  { src: "/images/photos/36.webp", width: 2000, height: 1334 },
  { src: "/images/photos/31.webp", width: 1334, height: 2000 },
  { src: "/images/photos/34.webp", width: 1334, height: 2000 },
  { src: "/images/photos/37.webp", width: 1334, height: 2000 },
  { src: "/images/photos/38.webp", width: 1334, height: 2000 },
  { src: "/images/photos/39.webp", width: 1334, height: 2000 },
  { src: "/images/photos/46.webp", width: 1334, height: 2000 },
  { src: "/images/photos/44.webp", width: 1334, height: 2000 },
  { src: "/images/photos/45.webp", width: 1334, height: 2000 },
  { src: "/images/photos/23.webp", width: 1327, height: 2000 },
  { src: "/images/photos/22.webp", width: 1327, height: 2000 },
  { src: "/images/photos/25.webp", width: 1334, height: 2000 },
  { src: "/images/photos/27.webp", width: 1341, height: 2000 },
  { src: "/images/photos/28.webp", width: 1404, height: 2000 },
  { src: "/images/photos/24.webp", width: 1352, height: 2000 },
  { src: "/images/photos/26.webp", width: 1395, height: 2000 },
  { src: "/images/photos/13.webp", width: 1334, height: 2000 },
  { src: "/images/photos/07.webp", width: 1320, height: 2000 },
  { src: "/images/photos/05.webp", width: 1320, height: 2000 },
  { src: "/images/photos/06.webp", width: 1320, height: 2000 },
];

export const madresImages: SiteImage[] = [
  { src: "/images/madres/01.webp", width: 1200, height: 1698 },
  { src: "/images/madres/02.webp", width: 1334, height: 2000 },
  { src: "/images/madres/03.webp", width: 1334, height: 2000 },
  { src: "/images/madres/04.webp", width: 1480, height: 2000 },
  { src: "/images/madres/05.webp", width: 1334, height: 2000 },
  { src: "/images/madres/06.webp", width: 1334, height: 2000 },
  { src: "/images/madres/07.webp", width: 1334, height: 2000 },
  { src: "/images/madres/08.webp", width: 1334, height: 2000 },
  { src: "/images/madres/09.webp", width: 2000, height: 1333 },
  { src: "/images/madres/10.webp", width: 2000, height: 1333 },
  { src: "/images/madres/11.webp", width: 1334, height: 2000 },
  { src: "/images/madres/12.webp", width: 1334, height: 2000 },
  { src: "/images/madres/13.webp", width: 1334, height: 2000 },
];

export const meLoDijeronImages: SiteImage[] = [
  { src: "/images/me-lo-dijeron-mil-veces/01.webp", width: 1800, height: 1200 },
  { src: "/images/me-lo-dijeron-mil-veces/02.webp", width: 1800, height: 1200 },
  { src: "/images/me-lo-dijeron-mil-veces/03.webp", width: 1800, height: 1200 },
  { src: "/images/me-lo-dijeron-mil-veces/04.webp", width: 2000, height: 1333 },
  { src: "/images/me-lo-dijeron-mil-veces/05.webp", width: 1800, height: 1200 },
  { src: "/images/me-lo-dijeron-mil-veces/06.webp", width: 1800, height: 1200 },
  { src: "/images/me-lo-dijeron-mil-veces/07.webp", width: 2000, height: 1332 },
  { src: "/images/me-lo-dijeron-mil-veces/08.webp", width: 1152, height: 771 },
];

export const meLoDijeronPoster: SiteImage = { src: "/images/me-lo-dijeron-mil-veces/poster.webp", width: 1200, height: 1800 };
