import type { MetadataRoute } from "next"
import { siteConfig } from "@/lib/site"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.name} · Ridgewood, Queens`,
    short_name: siteConfig.name,
    description: siteConfig.description,
    start_url: "/",
    display: "browser",
    background_color: "#f4eee4",
    theme_color: "#6f2630",
    icons: [{ src: "/logo.png", sizes: "512x512", type: "image/png" }],
  }
}
