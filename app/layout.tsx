import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { siteConfig } from "@/lib/site";
import { JsonLd, storeJsonLd } from "@/lib/schema";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MobileCallBar } from "@/components/mobile-call-bar";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Joy Perfumes | Perfume & Cologne Store in Ridgewood, Queens NY",
    template: "%s | Joy Perfumes",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  category: "Shopping",
  keywords: [
    "perfume store Ridgewood",
    "perfume store Queens",
    "cologne store Ridgewood",
    "designer fragrances Queens",
    "Lattafa perfume Queens",
    "perfume gift sets Queens",
    "Joy Perfumes",
  ],
  formatDetection: { telephone: true, address: true },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: siteConfig.name,
    title: "Joy Perfumes | Perfume & Cologne Store in Ridgewood, Queens NY",
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Joy Perfumes | Ridgewood's Fragrance Store",
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#6f2630",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${manrope.variable} ${cormorant.variable} antialiased`}
      >
        <JsonLd data={storeJsonLd} />
        <a
          href="#main-content"
          className="sr-only z-[100] rounded bg-white px-4 py-2 text-primary focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content" className="min-h-screen overflow-hidden bg-background">
          {children}
        </main>
        <SiteFooter />
        <MobileCallBar />
      </body>
    </html>
  );
}
