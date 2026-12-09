import { ImageResponse } from "next/og"
import { siteConfig } from "@/lib/site"

export const size = { width: 1200, height: 630 }
export const contentType = "image/png"
export const alt = "Joy Perfumes, perfume and cologne store in Ridgewood, Queens"

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "white" }}>
        <div style={{ display: "flex", background: "#a3162a", color: "white", padding: "56px 72px", fontSize: 88, fontWeight: 800, letterSpacing: -2 }}>
          Joy Perfumes
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, padding: "56px 72px" }}>
          <div style={{ display: "flex", fontSize: 56, fontWeight: 700, color: "#1c1917", lineHeight: 1.15 }}>
            Perfume and cologne in Ridgewood, Queens
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, color: "#44403c" }}>
            <div style={{ display: "flex" }}>{siteConfig.address.street} {siteConfig.crossStreet}</div>
            <div style={{ display: "flex", fontWeight: 700, color: "#1c1917" }}>{siteConfig.phoneDisplay}</div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  )
}
