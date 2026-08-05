import { SiteHeader } from "@/components/site-header";
import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { GallerySection } from "@/components/gallery-section";
import { ReviewsSection } from "@/components/reviews-section";
import { FaqSection, faqs } from "@/components/faq-section";
import { ContactSection } from "@/components/contact-section";
import { SiteFooter } from "@/components/site-footer";
import { MobileCallBar } from "@/components/mobile-call-bar";
import { siteConfig, storeHours } from "@/lib/site";

export default function Home() {
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": ["Store", "LocalBusiness"],
    "@id": `${siteConfig.url}/#store`,
    name: siteConfig.name,
    url: siteConfig.url,
    image: [
      `${siteConfig.url}/images/storefront.jpg`,
      `${siteConfig.url}/images/gallery1.jpg`,
      `${siteConfig.url}/images/gallery2.jpg`,
    ],
    description: siteConfig.description,
    telephone: "+1-718-497-0077",
    priceRange: siteConfig.priceRange,
    paymentAccepted: siteConfig.paymentAccepted.join(", "),
    currenciesAccepted: "USD",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.locality,
      addressRegion: siteConfig.address.region,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    hasMap: siteConfig.directionsUrl,
    areaServed: siteConfig.neighborhoods.map((neighborhood) => ({
      "@type": "Place",
      name: neighborhood,
    })),
    knowsAbout: [
      "Designer perfume",
      "Men's cologne",
      "Women's perfume",
      "Fragrance gift sets",
    ],
    openingHoursSpecification: storeHours.map((hours) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${hours.day}`,
      opens: hours.day === "Sunday" ? "11:00" : "10:30",
      closes: hours.day === "Sunday" ? "18:30" : "20:00",
    })),
    sameAs: [siteConfig.social.facebook, siteConfig.social.instagram],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <a
        href="#main-content"
        className="sr-only z-[100] rounded bg-white px-4 py-2 text-primary focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content" className="min-h-screen overflow-hidden bg-background">
        <HeroSection />
        <AboutSection />
        <GallerySection />
        <ReviewsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <MobileCallBar />
    </>
  );
}
