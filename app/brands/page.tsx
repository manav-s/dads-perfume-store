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

      <section className="border-b border-stone-200">
        <div className="mx-auto max-w-6xl px-4 py-10 md:px-6 lg:py-14">
          <Breadcrumbs items={crumbs} />
          <h1 className="mt-6 max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight text-stone-950 sm:text-5xl">
            Perfume brands at Joy Perfumes
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-700">
            Authentic perfume and cologne from these brands and more, at prices below the department store. What&apos;s on the shelf changes, so call or text to check on a specific bottle.
          </p>
          <div className="mt-8">
            <ContactButtons />
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {brands.map((brand) => {
              const inCategories = categories.filter((c) => c.brands.includes(brand.slug))
              return (
                <li key={brand.slug} id={brand.slug} className="scroll-mt-32 border-b border-stone-200 py-5">
                  <h2 className="text-lg font-bold text-stone-950">{brand.name}</h2>
                  <p className="mt-1 text-sm leading-6 text-stone-600">{brand.note}</p>
                  <p className="mt-2 flex flex-wrap gap-x-3 text-sm">
                    {inCategories.map((c) => (
                      <Link key={c.slug} href={`/${c.slug}`} className="text-primary hover:underline">
                        {c.label}
                      </Link>
                    ))}
                  </p>
                </li>
              )
            })}
          </ul>

          <p className="mt-10 max-w-2xl leading-7 text-stone-700">
            <span className="font-semibold text-stone-950">Don&apos;t see your brand? </span>
            We carry more than we can list here. If what you want isn&apos;t on the shelf, we can usually order it.
          </p>
        </div>
      </section>

      <VisitStrip />
    </>
  )
}
