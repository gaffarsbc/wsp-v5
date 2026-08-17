import type { MetadataRoute } from "next";
import { IS_INDEXABLE_PRODUCTION, SITE_URL } from "./config";
import { indexablePaths } from "./seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!IS_INDEXABLE_PRODUCTION) return [];
  return indexablePaths.map((path) => ({
    url: `${SITE_URL}${path ? `/${path}` : ""}`,
    changeFrequency: path.startsWith("resources/") ? "monthly" : "quarterly",
    priority: path === "" ? 1 : path === "services" || path === "contact" ? 0.9 : 0.7,
  }));
}
