import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

// The portfolio is a single page; its sections are anchors on that page, not separate URLs.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
