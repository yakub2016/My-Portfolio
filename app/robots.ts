import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

/*
 * Search and AI-answer crawlers are allowed to read the public portfolio.
 * Training crawlers (GPTBot, ClaudeBot) sit in their own group so you can
 * change their access without affecting search. Set `disallow: "/"` there to opt out.
 */
const searchCrawlers = ["Googlebot", "Bingbot", "OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "PerplexityBot"];
const trainingCrawlers = ["GPTBot", "ClaudeBot"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      ...searchCrawlers.map((userAgent) => ({ userAgent, allow: "/" })),
      ...trainingCrawlers.map((userAgent) => ({ userAgent, allow: "/" })),
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
