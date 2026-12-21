import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = "https://typepulse-umber.vercel.app";
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/dashboard", "/history", "/progress", "/result", "/login", "/register", "/leaderboard"] },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
