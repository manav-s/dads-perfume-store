import type { MetadataRoute } from "next"
import { categories } from "@/lib/categories"
import { popularPath } from "@/lib/fragrances"
import { siteConfig } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(siteConfig.lastUpdated)
  return [
    { url: siteConfig.url, lastModified, changeFrequency: "monthly", priority: 1 },
    ...categories.map((category) => ({
      url: `${siteConfig.url}/${category.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${siteConfig.url}${popularPath}`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteConfig.url}/brands`, lastModified, changeFrequency: "monthly", priority: 0.6 },
  ]
}
