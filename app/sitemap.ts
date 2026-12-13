import type { MetadataRoute } from "next";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://YOUR-DOMAIN.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/tools", "/pricing", "/about", "/contact", "/privacy", "/terms"];
  return pages.map((path) => ({
    url: new URL(path, baseUrl).toString(),
    lastModified: new Date(),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path === "/tools" ? 0.9 : 0.6,
  }));
}
