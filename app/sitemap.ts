import type { MetadataRoute } from "next";
import { articles } from "@/data/articles";

const routes = [
  "", "typing-test", "1-minute-test", "2-minute-test", "3-minute-test", "5-minute-test",
  "wpm-test", "typing-practice", "average-typing-speed", "what-is-a-good-wpm",
  "how-to-improve-typing-speed", "blog", "about", "contact", "privacy", "terms",
  ...articles.map((article) => `blog/${article.slug}`),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://typepulse-umber.vercel.app";
  const lastModified = new Date("2026-12-21T00:00:00.000Z");
  return routes.map((route) => ({
    url: `${baseUrl}/${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
