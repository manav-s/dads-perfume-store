import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { siteConfig } from "@/lib/site";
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
    "designer fragrances Queens",
    "authentic perfume NYC",
    "cologne store Ridgewood",
    "discount designer perfume Queens",
    "Joy Perfumes",
  ],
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
        {children}
      </body>
    </html>
  );
}
