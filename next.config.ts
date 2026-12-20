import type { NextConfig } from "next";

/** Addresses of the old WordPress site and where they live now. */
const oldPages: Record<string, string> = {
  "/madres-2": "/projects/madres",
  "/madres": "/projects/madres",
  "/amor-a-primera-call": "/projects/amor-a-primera-call",
  "/me-lo-dijeron-mil-veces": "/projects/me-lo-dijeron-mil-veces",
  "/terapia-de-pareja": "/projects/terapia-de-pareja",
  "/contacto": "/contact",
  "/videobook": "/reel",
  "/reel-viejo": "/reel",
  "/contact-old": "/contact",
};

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75],
    localPatterns: [{ pathname: "/images/**", search: "" }],
    remotePatterns: [],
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
