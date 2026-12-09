import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, MessageCircle, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Breadcrumbs, VisitStrip } from "@/components/category-page"
import { categories } from "@/lib/categories"
import { breadcrumbJsonLd, JsonLd, webPageJsonLd } from "@/lib/schema"
import { brands, siteConfig } from "@/lib/site"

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

      <section className="bg-[#f4eee4]">
        <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 lg:py-16">
          <Breadcrumbs items={crumbs} />
          <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-primary">Our brands · Ridgewood, Queens</p>
          <h1 className="mt-4 max-w-4xl font-serif text-5xl font-semibold leading-[0.95] tracking-[-0.03em] text-stone-950 sm:text-6xl lg:text-7xl">
            Designer perfume brands at Joy Perfumes
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-600">
            We carry 100% authentic perfumes and colognes from the world&apos;s best-known fragrance houses, at prices below the department store. Stock changes often, so call or text us to check on a specific bottle.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-12 rounded-full px-7 font-bold">
              <a href={siteConfig.phoneHref}>
                <Phone />
                Call {siteConfig.phoneDisplay}
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-12 rounded-full border-stone-300 bg-white/70 px-7 font-bold">
              <a href={siteConfig.textHref}>
                <MessageCircle />
                Text to check stock
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-[#fffdf9] py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <ul className="grid gap-px overflow-hidden rounded-3xl border border-stone-200 bg-stone-200 sm:grid-cols-2 lg:grid-cols-4">
            {brands.map((brand) => {
              const inCategories = categories.filter((c) => c.brands.includes(brand.slug))
              return (
                <li key={brand.slug} id={brand.slug} className="scroll-mt-32 bg-[#f8f3eb] p-7">
                  <h2 className="font-serif text-2xl font-semibold text-stone-950">{brand.name}</h2>
                  <p className="mt-2 text-sm leading-6 text-stone-600">{brand.note}</p>
                  <p className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-xs font-bold text-primary">
                    {inCategories.map((c) => (
                      <Link key={c.slug} href={`/${c.slug}`} className="hover:underline">
                        {c.label}
                      </Link>
                    ))}
                  </p>
                </li>
              )
            })}
          </ul>

          <div className="mx-auto mt-14 max-w-2xl text-center">
            <h2 className="font-serif text-4xl font-semibold text-stone-950">Don&apos;t see your brand?</h2>
            <p className="mt-4 leading-7 text-stone-600">
              We carry many more fragrance houses than we can list here. If the scent you want is not on our shelves, we will do our best to order it for you.
            </p>
            <Link href="/#contact" className="mt-6 inline-flex items-center gap-2 font-bold text-primary underline decoration-primary/30 underline-offset-4">
              Visit the store
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <VisitStrip />
    </>
  )
}
