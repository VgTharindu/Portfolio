import type { MetadataRoute } from "next";
import { site } from "@/data/content";
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url, changeFrequency: "monthly", priority: 1, lastModified: "2026-12-25", images: [`${site.url}/images/vg-tharindu-sampath.jpg`, `${site.url}/og-image-v2.jpg`] }];
}
