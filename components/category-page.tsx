import Image from "next/image"
import Link from "next/link"
import { FaqList } from "@/components/faq-section"
import { FragranceList } from "@/components/fragrance-list"
import { categories, type Category } from "@/lib/categories"
import { type FragranceGroup, fragranceGroups, fragrancesIn, popularPath } from "@/lib/fragrances"
import { brands, siteConfig, storeHours } from "@/lib/site"
import { breadcrumbJsonLd, faqJsonLd, JsonLd, webPageJsonLd } from "@/lib/schema"
import { btnGhost, btnGold } from "@/lib/ui"

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs uppercase tracking-[0.16em] text-mute">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link href="/" className="hover:text-paper">Home</Link>
        </li>
        {items.map((item, index) => (
          <li key={item.path} className="flex items-center gap-2">
            <span aria-hidden="true">/</span>
            {index === items.length - 1 ? (
              <span aria-current="page" className="text-gold">{item.name}</span>
            ) : (
              <Link href={item.path} className="hover:text-paper">{item.name}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function ContactButtons() {
  return (
    <div className="flex flex-wrap gap-3">
      <a href={siteConfig.phoneHref} className={btnGold}>Call {siteConfig.phoneDisplay}</a>
      <a href={siteConfig.textHref} className={btnGhost}>Text to check stock</a>
    </div>
  )
}

export function VisitStrip() {
  return (
    <section className="border-t border-line bg-night-2 py-14">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 text-sm leading-7 text-mute sm:grid-cols-3 md:px-10">
        <div>
          <h2 className="text-xs uppercase tracking-[0.2em] text-gold">Address</h2>
          <p className="mt-3">
            <span className="text-paper">{siteConfig.address.street}</span> {siteConfig.crossStreet}
            <br />
            {siteConfig.address.locality}, {siteConfig.address.region} {siteConfig.address.postalCode}
            <br />
            <a href={siteConfig.directionsUrl} target="_blank" rel="noreferrer" className="text-gold hover:text-paper">Directions →</a>
          </p>
        </div>
        <div>
          <h2 className="text-xs uppercase tracking-[0.2em] text-gold">Hours</h2>
          <p className="mt-3">
            Mon–Sat <span className="text-paper">{storeHours[0].time}</span>
            <br />
            Sunday <span className="text-paper">{storeHours[6].time}</span>
          </p>
        </div>
        <div>
          <h2 className="text-xs uppercase tracking-[0.2em] text-gold">Call or text</h2>
          <p className="mt-3">
            Call <a href={siteConfig.phoneHref} className="text-paper hover:text-gold">{siteConfig.phoneDisplay}</a>
            <br />
            Text <a href={siteConfig.textHref} className="text-paper hover:text-gold">{siteConfig.textDisplay}</a>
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
  const popular = fragranceGroups.some((g) => g.group === category.slug)
    ? fragrancesIn(category.slug as FragranceGroup)
    : []

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={webPageJsonLd({ path, name: category.h1, description: category.metaDescription })} />
      <JsonLd data={faqJsonLd(category.faqs)} />

      <section className="grid lg:min-h-[640px] lg:grid-cols-2">
        <div className="flex flex-col justify-center px-5 py-14 md:px-10 lg:py-20 lg:pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] lg:pr-16">
          <Breadcrumbs items={crumbs} />
          <h1 className="mt-8 font-serif text-5xl leading-[1] text-paper sm:text-6xl xl:text-7xl">{category.h1}</h1>
          <p className="mt-6 max-w-md text-lg leading-8 text-mute">{category.intro}</p>
          <div className="mt-10">
            <ContactButtons />
          </div>
        </div>
        <figure className="relative aspect-[4/5] lg:aspect-auto">
          <Image src={category.image.src} alt={category.image.alt} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          <figcaption className="absolute bottom-0 right-0 bg-night/80 px-4 py-2 text-xs text-mute">{category.image.caption}</figcaption>
        </figure>
      </section>

      <section className="border-t border-line py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="grid gap-12 md:grid-cols-3">
            {category.sections.map((section) => (
              <div key={section.heading} className="border-t border-gold/40 pt-6">
                <h2 className="font-serif text-2xl text-paper">{section.heading}</h2>
                <p className="mt-3 leading-8 text-mute">{section.body}</p>
              </div>
            ))}
          </div>

          {categoryBrands.length > 1 && (
            <div className="mt-20">
              <h2 className="text-xs uppercase tracking-[0.2em] text-gold">{category.label} brands</h2>
              <p className="mt-5 font-serif text-2xl leading-[1.6] text-paper/90">
                {categoryBrands.map((brand, i) => (
                  <span key={brand.slug}>
                    <Link href={`/brands#${brand.slug}`} className="transition-colors hover:text-gold">{brand.name}</Link>
                    {i < categoryBrands.length - 1 ? <span className="text-mute"> · </span> : null}
                  </span>
                ))}
              </p>
            </div>
          )}
        </div>
      </section>

      {popular.length > 0 && (
        <section className="border-t border-line py-20">
          <div className="mx-auto max-w-7xl px-5 md:px-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-serif text-4xl text-paper sm:text-5xl">Popular {category.label.toLowerCase()}</h2>
              <Link href={popularPath} className="text-xs uppercase tracking-[0.16em] text-gold hover:text-paper">
                All 50 popular perfumes &amp; colognes →
              </Link>
            </div>
            <p className="mt-3 max-w-xl leading-7 text-mute">
              Ones people ask for most. Stock changes, so text us to check before you come in.
            </p>
            <div className="mt-6">
              <FragranceList items={popular} />
            </div>
          </div>
        </section>
      )}

      {category.review && (
        <section className="border-t border-line bg-night-2 py-20">
          <figure className="mx-auto max-w-4xl px-5 md:px-10">
            <p className="tracking-[0.3em] text-gold">★★★★★</p>
            <blockquote className="mt-5 font-serif text-3xl italic leading-[1.35] text-paper sm:text-4xl">“{category.review.text}”</blockquote>
            <figcaption className="mt-6 text-xs uppercase tracking-[0.2em] text-mute">
              {category.review.author} · Google review ·{" "}
              <a href={siteConfig.reviewsUrl} target="_blank" rel="noreferrer" className="text-gold hover:text-paper">
                {siteConfig.googleRating}★ from {siteConfig.googleReviewCount} reviews
              </a>
            </figcaption>
          </figure>
        </section>
      )}

      <section className="border-t border-line py-20">
        <div className="mx-auto max-w-3xl px-5 md:px-10">
          <h2 className="font-serif text-4xl text-paper">Questions</h2>
          <FaqList faqs={category.faqs} headingLevel="h3" />

          <p className="mt-12 text-sm text-mute">
            <span className="text-paper">Also see: </span>
            {related.map((item, i) => (
              <span key={item.slug}>
                <Link href={`/${item.slug}`} className="text-gold hover:text-paper">{item.label}</Link>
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
