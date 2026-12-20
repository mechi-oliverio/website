import { photoImages, type SiteImage } from "./images";

/**
 * The Photos grid: 4 columns on desktop, 2 on mobile, every row full.
 *
 * - "single": 1 cell (portrait photos)
 * - "wide": 2 cells side by side (landscape photos)
 * - "feature": 2 × 2 cells (collages shown large)
 *
 * The order is hand-made so rows always close on both 4 and 2 columns and
 * no two collages touch: between two "wide" or "feature" tiles there is
 * always an even number of "single" ones. Keep that rule when editing.
 * The first 8 tiles are shown before "Ver más".
 */
export type GalleryTile = SiteImage & { span: "single" | "wide" | "feature" };

type Span = GalleryTile["span"];

function tile(n: string, span: Span): GalleryTile {
  const image = photoImages.find((img) => img.src === `/images/photos/${n}.webp`);
  if (!image) throw new Error(`Missing photo ${n}`);
  return { ...image, span };
}

const single = (n: string) => tile(n, "single");
const wide = (n: string) => tile(n, "wide");
const feature = (n: string) => tile(n, "feature");

export const galleryTiles: GalleryTile[] = [
  // --- first view: 8 photos (3 rows) ---
  feature("19"), // collage
  single("01"),
  single("04"),
  single("29"),
  single("21"),
  wide("35"),
  single("42"),
  single("18"),

  // --- after "Ver más" ---
  wide("20"),
  single("11"), // collage
  single("12"),

  single("17"),
  single("14"),
  single("16"),
  single("03"), // collage

  wide("30"),
  wide("09"),

  single("43"),
  single("41"),
  wide("32"),
  single("33"),
  single("31"),
  wide("36"),

  wide("40"),
  single("37"),
  single("38"),

  single("39"),
  single("10"), // collage
  single("44"),
  single("45"),

  single("23"),
  single("22"),
  single("25"),
  single("27"),

  wide("08"), // collage
  single("28"),
  single("24"),

  single("26"),
  single("13"),
  single("15"),
  single("07"),

  // --- last: the short-hair collage ---
  feature("02"), // collage
  single("05"),
  single("06"),
  single("34"),
  single("46"),
];
