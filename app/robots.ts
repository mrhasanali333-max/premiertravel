import type { MetadataRoute } from "next";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://YOUR-DOMAIN.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/dashboard", "/chat", "/files", "/history", "/settings", "/login", "/signup", "/admin"] },
    sitemap: new URL("/sitemap.xml", baseUrl).toString(),
  };
}
