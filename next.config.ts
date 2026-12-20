import type { NextConfig } from "next";

/**
 * The site is a single page. Old addresses (WordPress, and the first
 * multi-page version) land on the matching section.
 */
const oldPages: Record<string, string> = {
  "/reel": "/#reel",
  "/reel-viejo": "/#reel",
  "/videobook": "/#reel",
  "/amor-a-primera-call": "/#amor-a-primera-call",
  "/projects/amor-a-primera-call": "/#amor-a-primera-call",
  "/photos": "/#photos",
  "/projects": "/#teatro",
  "/madres": "/#madres",
  "/madres-2": "/#madres",
  "/projects/madres": "/#madres",
  "/me-lo-dijeron-mil-veces": "/#me-lo-dijeron-mil-veces",
  "/projects/me-lo-dijeron-mil-veces": "/#me-lo-dijeron-mil-veces",
  "/contact": "/#contact",
  "/contacto": "/#contact",
  "/contact-old": "/#contact",
  "/about": "/#about",
  "/terapia-de-pareja": "/",
  "/projects/terapia-de-pareja": "/",
};

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75],
    localPatterns: [{ pathname: "/images/**", search: "" }],
    // Optimized images are cached for a year (they never change in place).
    minimumCacheTTL: 31536000,
  },
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  async redirects() {
    return [
      ...Object.entries(oldPages).map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
      // Old image links shared outside the site.
      { source: "/wp-content/:path*", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
