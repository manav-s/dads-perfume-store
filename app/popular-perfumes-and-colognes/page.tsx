import type { Metadata } from "next"
import Link from "next/link"
import { Breadcrumbs, ContactButtons, VisitStrip } from "@/components/category-page"
import { FragranceList } from "@/components/fragrance-list"
import { fragranceGroups, fragrances, fragrancesIn, popularPath } from "@/lib/fragrances"
import { breadcrumbJsonLd, JsonLd, webPageJsonLd } from "@/lib/schema"
import { siteConfig } from "@/lib/site"

const title = "50 Popular Perfumes & Colognes in Ridgewood, Queens"
const description =
  "Dior Sauvage, Versace Eros, YSL Libre, Lancôme La Vie Est Belle, Lattafa Khamrah and more of the most popular perfumes and colognes. Ask about them at Joy Perfumes in Ridgewood, Queens."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: popularPath },
  openGraph: {
    type: "website",
    url: popularPath,
    title: `${title} | Joy Perfumes`,
    description,
    images: [{ url: "/images/gallery1.jpg", alt: "Designer colognes on the shelf at Joy Perfumes in Ridgewood, Queens" }],
  },
}

const itemListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Popular perfumes and colognes",
  numberOfItems: fragrances.length,
  itemListElement: fragrances.map((f, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: `${f.brand} ${f.name}`,
  })),
}

export default function PopularPage() {
  const crumbs = [{ name: "Popular perfumes", path: popularPath }]
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={webPageJsonLd({ path: popularPath, name: title, description })} />
      <JsonLd data={itemListJsonLd} />

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-10 lg:py-24">
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-8 max-w-4xl font-serif text-5xl leading-[1] text-paper sm:text-6xl xl:text-7xl">
          50 popular perfumes and colognes
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-mute">
          The fragrances people ask for most, from Dior Sauvage to Lattafa Khamrah. What&apos;s on the shelf changes, so
          call or text before you come in. If we don&apos;t have it, we can usually order it.
        </p>
        <div className="mt-10">
          <ContactButtons />
        </div>
        <nav aria-label="Jump to" className="mt-12 flex flex-wrap gap-3 text-xs uppercase tracking-[0.16em]">
          {fragranceGroups.map((g) => (
            <a key={g.group} href={`#${g.group}`} className="border border-line px-4 py-2 text-paper hover:border-gold hover:text-gold">
              {g.heading} ({fragrancesIn(g.group).length})
            </a>
          ))}
        </nav>
      </section>

      {fragranceGroups.map((g) => (
        <section key={g.group} id={g.group} className="scroll-mt-28 border-t border-line py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-5 md:px-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-serif text-4xl text-paper sm:text-5xl">{g.heading}</h2>
                <p className="mt-3 max-w-xl leading-7 text-mute">{g.blurb}</p>
              </div>
              <Link href={`/${g.group}`} className="text-xs uppercase tracking-[0.16em] text-gold hover:text-paper">
                More about {g.heading.toLowerCase()} →
              </Link>
            </div>
            <div className="mt-6">
              <FragranceList items={fragrancesIn(g.group)} />
            </div>
          </div>
        </section>
      ))}

      <section className="border-t border-line py-16">
        <p className="mx-auto max-w-3xl px-5 text-center leading-8 text-mute md:px-10">
          <span className="text-paper">Looking for something else? </span>
          Text the name to <a href={siteConfig.textHref} className="text-gold hover:text-paper">{siteConfig.textDisplay}</a>{" "}
          or see <Link href="/perfume-gift-sets" className="text-gold hover:text-paper">gift sets</Link> and{" "}
          <Link href="/brands" className="text-gold hover:text-paper">all brands</Link>.
        </p>
      </section>

      <VisitStrip />
    </>
  )
}
