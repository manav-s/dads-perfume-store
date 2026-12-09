import Image from "next/image"
import Link from "next/link"
import { ChevronRight, MapPin, MessageCircle, Phone } from "lucide-react"
import { categories, type Category } from "@/lib/categories"
import { brands, siteConfig, storeHours } from "@/lib/site"
import { breadcrumbJsonLd, faqJsonLd, JsonLd, webPageJsonLd } from "@/lib/schema"

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-stone-500">
      <ol className="flex flex-wrap items-center gap-1">
        <li>
          <Link href="/" className="hover:text-primary">Home</Link>
        </li>
        {items.map((item, index) => (
          <li key={item.path} className="flex items-center gap-1">
            <ChevronRight className="size-3.5" aria-hidden="true" />
            {index === items.length - 1 ? (
              <span aria-current="page" className="text-stone-800">{item.name}</span>
            ) : (
              <Link href={item.path} className="hover:text-primary">{item.name}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function ContactButtons({ textLabel = `Text ${siteConfig.textDisplay}` }: { textLabel?: string }) {
  return (
    <div className="flex flex-wrap gap-3">
      <a href={siteConfig.phoneHref} className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-primary/90">
        <Phone className="size-4" />
        Call {siteConfig.phoneDisplay}
      </a>
      <a href={siteConfig.textHref} className="inline-flex items-center gap-2 rounded-md border border-stone-300 px-5 py-3 text-sm font-semibold text-stone-900 hover:border-stone-500">
        <MessageCircle className="size-4" />
        {textLabel}
      </a>
      <a href={siteConfig.directionsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-md border border-stone-300 px-5 py-3 text-sm font-semibold text-stone-900 hover:border-stone-500">
        <MapPin className="size-4" />
        Directions
      </a>
    </div>
  )
}

export function VisitStrip() {
  return (
    <section className="border-t border-stone-200 bg-stone-50 py-12">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 text-sm leading-6 text-stone-700 sm:grid-cols-3 md:px-6">
        <div>
          <h2 className="font-semibold text-stone-950">Address</h2>
          <p className="mt-1">
            {siteConfig.address.street} ({siteConfig.crossStreet})
            <br />
            {siteConfig.address.locality}, {siteConfig.address.region} {siteConfig.address.postalCode}
          </p>
        </div>
        <div>
          <h2 className="font-semibold text-stone-950">Hours</h2>
          <p className="mt-1">
            Mon–Sat {storeHours[0].time}
            <br />
            Sun {storeHours[6].time}
          </p>
        </div>
        <div>
          <h2 className="font-semibold text-stone-950">Phone</h2>
          <p className="mt-1">
            Call <a href={siteConfig.phoneHref} className="font-semibold text-primary hover:underline">{siteConfig.phoneDisplay}</a>
            <br />
            Text <a href={siteConfig.textHref} className="font-semibold text-primary hover:underline">{siteConfig.textDisplay}</a>
          </p>
        </div>
      </div>
    </section>
  )
}

export function CategoryPage({ category }: { category: Category }) {
  const path = `/${category.slug}`
  const crumbs = [{ name: category.label, path }]
  const categoryBrands = category.brands
    .map((slug) => brands.find((brand) => brand.slug === slug))
    .filter((brand) => brand !== undefined)
  const related = category.related
    .map((slug) => categories.find((c) => c.slug === slug))
    .filter((c) => c !== undefined)

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={webPageJsonLd({ path, name: category.h1, description: category.metaDescription })} />
      <JsonLd data={faqJsonLd(category.faqs)} />

      <section className="border-b border-stone-200">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-10 md:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:py-14">
          <div>
            <Breadcrumbs items={crumbs} />
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-stone-950 sm:text-5xl">
              {category.h1}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-stone-700">{category.intro}</p>
            <div className="mt-8">
              <ContactButtons />
            </div>
          </div>
          <figure>
            <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-stone-100">
              <Image src={category.image.src} alt={category.image.alt} fill priority sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
            </div>
            <figcaption className="mt-2 text-xs text-stone-500">{category.image.caption}</figcaption>
          </figure>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <div className="grid gap-8 md:grid-cols-3">
            {category.sections.map((section) => (
              <div key={section.heading}>
                <h2 className="text-lg font-bold text-stone-950">{section.heading}</h2>
                <p className="mt-2 leading-7 text-stone-700">{section.body}</p>
              </div>
            ))}
          </div>

          {categoryBrands.length > 1 && (
            <p className="mt-10 leading-7 text-stone-700">
              <span className="font-semibold text-stone-950">Brands we carry: </span>
              {categoryBrands.map((brand, i) => (
                <span key={brand.slug}>
                  <Link href={`/brands#${brand.slug}`} className="hover:text-primary hover:underline">{brand.name}</Link>
                  {i < categoryBrands.length - 1 ? ", " : "."}
                </span>
              ))}
            </p>
          )}

          {category.review && (
            <figure className="mt-12 max-w-2xl border-l-2 border-primary pl-5">
              <blockquote className="text-lg leading-8 text-stone-800">“{category.review.text}”</blockquote>
              <figcaption className="mt-2 text-sm text-stone-600">
                {category.review.author}, Google review ·{" "}
                <a href={siteConfig.reviewsUrl} target="_blank" rel="noreferrer" className="text-primary hover:underline">
                  {siteConfig.googleRating}★ from {siteConfig.googleReviewCount} reviews
                </a>
              </figcaption>
            </figure>
          )}
        </div>
      </section>

      <section className="border-t border-stone-200 py-12 lg:py-16">
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          <h2 className="text-2xl font-extrabold tracking-tight text-stone-950">Questions</h2>
          <div className="mt-5 divide-y divide-stone-200 border-y border-stone-200">
            {category.faqs.map((faq) => (
              <details key={faq.question} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-semibold text-stone-950 [&::-webkit-details-marker]:hidden">
                  <h3>{faq.question}</h3>
                  <span aria-hidden="true" className="text-xl font-normal text-stone-400 group-open:hidden">+</span>
                  <span aria-hidden="true" className="hidden text-xl font-normal text-stone-400 group-open:inline">−</span>
                </summary>
                <p className="mt-2 leading-7 text-stone-700">{faq.answer}</p>
              </details>
            ))}
          </div>

          <p className="mt-10 text-sm text-stone-700">
            <span className="font-semibold text-stone-950">Also see: </span>
            {related.map((item, i) => (
              <span key={item.slug}>
                <Link href={`/${item.slug}`} className="text-primary hover:underline">{item.label}</Link>
                {i < related.length - 1 ? " · " : ""}
              </span>
            ))}
          </p>
        </div>
      </section>

      <VisitStrip />
    </>
  )
}
