import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://premiertravel-github.vercel.app";
  return [
    "",
    "/tools",
    "/tools/writing",
    "/tools/pdf",
    "/tools/translator",
    "/tools/resume-builder",
    "/tools/quiz-maker",
    "/tools/caption-generator",
    "/tools/coding",
    "/tools/study",
    "/tools/business",
    "/tools/travel",
    "/tools/image",
    "/tools/voice",
    "/pricing",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
