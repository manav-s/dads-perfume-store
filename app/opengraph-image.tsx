import { ImageResponse } from "next/og"
import { siteConfig } from "@/lib/site"

export const size = {
  width: 1200,
  height: 630,
}
export const contentType = "image/png"
export const alt = "Joy Perfumes — authentic designer fragrances in Ridgewood, Queens"

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f4eee4",
          padding: 72,
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 56,
              height: 56,
              borderRadius: 12,
              background: "#6f2630",
              color: "white",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            JP
          </div>
          <div
            style={{
              fontSize: 24,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "#6f2630",
              fontWeight: 700,
            }}
          >
            Since 2005 · Ridgewood, Queens
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 82,
              lineHeight: 1.03,
              color: "#1c1917",
              fontWeight: 700,
              letterSpacing: -2,
            }}
          >
            Authentic designer perfumes,
          </div>
          <div
            style={{
              fontSize: 82,
              lineHeight: 1.03,
              color: "#6f2630",
              fontWeight: 700,
              letterSpacing: -2,
            }}
          >
            without the markup.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid #d6c9b4",
            paddingTop: 32,
            fontSize: 28,
            color: "#44403c",
          }}
        >
          <div style={{ display: "flex" }}>{siteConfig.address.street}, Ridgewood NY</div>
          <div style={{ display: "flex", fontWeight: 700, color: "#1c1917" }}>
            {siteConfig.phoneDisplay}
          </div>
        </div>
      </div>
    ),
    { ...size }
  )
}
