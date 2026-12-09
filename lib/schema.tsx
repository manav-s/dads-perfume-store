import { navLinks, siteConfig, storeHours } from "@/lib/site"

const storeId = `${siteConfig.url}/#store`
const websiteId = `${siteConfig.url}/#website`

function to24h(time: string) {
  const [clock, period] = time.trim().split(" ")
  const [h, m] = clock.split(":").map(Number)
  const hours = period === "PM" && h !== 12 ? h + 12 : period === "AM" && h === 12 ? 0 : h
  return `${String(hours).padStart(2, "0")}:${String(m).padStart(2, "0")}`
}

export const storeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Store", "LocalBusiness"],
      "@id": storeId,
      name: siteConfig.name,
      alternateName: "Joy Perfumes & Style",
      url: siteConfig.url,
      logo: `${siteConfig.url}/logo.png`,
      image: [
        `${siteConfig.url}/images/storefront.jpg`,
        `${siteConfig.url}/images/gallery1.jpg`,
        `${siteConfig.url}/images/gallery2.jpg`,
      ],
      description: siteConfig.description,
      slogan: "Authentic designer perfumes, without the department store markup.",
      foundingDate: siteConfig.foundingYear,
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
      areaServed: siteConfig.neighborhoods.map((name) => ({ "@type": "Place", name })),
      knowsAbout: [
        "Designer perfume",
        "Men's cologne",
        "Women's perfume",
        "Fragrance gift sets",
        "Arabic perfume",
        "Oud fragrances",
      ],
      openingHoursSpecification: storeHours.map((hours) => {
        const [opens, closes] = hours.time.split("–")
        return {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: `https://schema.org/${hours.day}`,
          opens: to24h(opens),
          closes: to24h(closes),
        }
      }),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Fragrances at Joy Perfumes",
        itemListElement: navLinks
          .filter((link) => link.href !== "/brands")
          .map((link) => ({
            "@type": "OfferCatalog",
            name: link.label,
            url: `${siteConfig.url}${link.href}`,
          })),
      },
      sameAs: [siteConfig.social.facebook, siteConfig.social.instagram],
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: siteConfig.url,
      name: siteConfig.name,
      inLanguage: "en-US",
      publisher: { "@id": storeId },
    },
  ],
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path === "/" ? "" : item.path}`,
    })),
  }
}

export function webPageJsonLd(page: { path: string; name: string; description: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${siteConfig.url}${page.path}#webpage`,
    url: `${siteConfig.url}${page.path}`,
    name: page.name,
    description: page.description,
    isPartOf: { "@id": websiteId },
    about: { "@id": storeId },
    inLanguage: "en-US",
  }
}

export function faqJsonLd(faqs: readonly { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  }
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  )
}
