import type { Metadata } from "next"
import Link from "next/link"
import { Breadcrumbs, ContactButtons, VisitStrip } from "@/components/category-page"
import { categories } from "@/lib/categories"
import { breadcrumbJsonLd, JsonLd, webPageJsonLd } from "@/lib/schema"
import { brands } from "@/lib/site"

const title = "Designer Perfume Brands in Ridgewood, Queens"
const description =
  "Dior, Armani, Gucci, Versace, YSL, Prada, Lancôme, Lattafa and more: the authentic perfume and cologne brands at Joy Perfumes in Ridgewood, Queens."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/brands" },
  openGraph: {
    type: "website",
    url: "/brands",
    title: `${title} | Joy Perfumes`,
    description,
    images: [{ url: "/images/storefront.jpg", alt: "Joy Perfumes & Style storefront in Ridgewood, Queens" }],
  },
}

export default function BrandsPage() {
  const crumbs = [{ name: "Brands", path: "/brands" }]
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={webPageJsonLd({ path: "/brands", name: title, description })} />

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-10 lg:py-24">
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-8 max-w-4xl font-serif text-5xl leading-[1] text-paper sm:text-6xl xl:text-7xl">
          Perfume brands at Joy Perfumes
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-mute">
          Authentic perfume and cologne from these houses and more, priced below the department store. What&apos;s on the
          shelf changes, so call or text to check on a specific bottle.
        </p>
        <div className="mt-10">
          <ContactButtons />
        </div>
      </section>

      <section className="border-t border-line py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <ul className="grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
            {brands.map((brand) => {
              const inCategories = categories.filter((c) => c.brands.includes(brand.slug))
              return (
                <li key={brand.slug} id={brand.slug} className="scroll-mt-32 border-b border-line py-7">
                  <h2 className="font-serif text-3xl text-paper">{brand.name}</h2>
                  <p className="mt-2 leading-7 text-mute">{brand.note}</p>
                  <p className="mt-3 flex flex-wrap gap-x-4 text-xs uppercase tracking-[0.14em]">
                    {inCategories.map((c) => (
                      <Link key={c.slug} href={`/${c.slug}`} className="text-gold hover:text-paper">
                        {c.label}
                      </Link>
                    ))}
                  </p>
                </li>
              )
            })}
          </ul>

          <p className="mt-14 max-w-2xl leading-8 text-mute">
            <span className="text-paper">Don&apos;t see your brand? </span>
            We carry more than we can list here. If what you want isn&apos;t on the shelf, we can usually order it.
          </p>
        </div>
      </section>

      <VisitStrip />
    </>
  )
}
