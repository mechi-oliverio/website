import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/reel", "/projects", ...projects.map((p) => `/projects/${p.slug}`), "/photos", "/contact"];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
