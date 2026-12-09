import { ImageResponse } from "next/og"
import { siteConfig } from "@/lib/site"

export const size = { width: 1200, height: 630 }
export const contentType = "image/png"
export const alt = "Joy Perfumes, designer perfume and cologne in Ridgewood, Queens"

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0d0c0b", padding: 72, fontFamily: "serif" }}>
        <div style={{ display: "flex", fontSize: 40, color: "#efe9df" }}>Joy Perfumes</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, lineHeight: 1, color: "#efe9df" }}>
          <div style={{ display: "flex" }}>Designer perfume in Ridgewood,</div>
          <div style={{ display: "flex", color: "#c8a464", fontStyle: "italic" }}>for less.</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#9d958a", borderTop: "1px solid #2b2824", paddingTop: 28 }}>
          <div style={{ display: "flex" }}>{siteConfig.address.street} {siteConfig.crossStreet}</div>
          <div style={{ display: "flex", color: "#c8a464" }}>{siteConfig.phoneDisplay}</div>
        </div>
      </div>
    ),
    { ...size }
  )
}
