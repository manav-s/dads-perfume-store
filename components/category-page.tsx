import Image from "next/image"
import Link from "next/link"
import { ArrowRight, BadgeCheck, ChevronRight, Clock3, MapPin, MessageCircle, Phone, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { categories, type Category } from "@/lib/categories"
import { brands, siteConfig, storeHours } from "@/lib/site"
import { breadcrumbJsonLd, faqJsonLd, JsonLd, webPageJsonLd } from "@/lib/schema"

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs font-semibold text-stone-500">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link href="/" className="hover:text-primary">Home</Link>
        </li>
        {items.map((item, index) => (
          <li key={item.path} className="flex items-center gap-1.5">
            <ChevronRight className="size-3" aria-hidden="true" />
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

export function VisitStrip() {
  return (
    <section className="bg-stone-950 py-16 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 md:grid-cols-3 md:px-6">
        <div>
          <h2 className="font-serif text-4xl font-semibold leading-none">Visit Joy Perfumes</h2>
          <p className="mt-4 leading-7 text-stone-400">
            Open 7 days a week in Ridgewood, Queens. Call or text before you come in to check if we have your scent.
          </p>
        </div>
        <div className="space-y-4 text-sm leading-6 text-stone-300">
          <p className="flex gap-3">
            <MapPin className="mt-0.5 size-4 shrink-0 text-[#d7ab67]" />
            <span>
              {siteConfig.address.street}
              <br />
              {siteConfig.address.locality}, {siteConfig.address.region} {siteConfig.address.postalCode}
              <br />
              <span className="text-stone-500">Corner of Myrtle Avenue</span>
            </span>
          </p>
          <p className="flex gap-3">
            <Clock3 className="mt-0.5 size-4 shrink-0 text-[#d7ab67]" />
            <span>
              Mon–Sat {storeHours[0].time}
              <br />
              Sun {storeHours[6].time}
            </span>
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
          <Button asChild size="lg" className="h-12 rounded-full bg-white px-6 font-bold text-stone-950 hover:bg-stone-200">
            <a href={siteConfig.phoneHref}>
              <Phone />
              {siteConfig.phoneDisplay}
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="h-12 rounded-full border-white/30 bg-transparent px-6 font-bold text-white hover:bg-white/10 hover:text-white">
            <a href={siteConfig.directionsUrl} target="_blank" rel="noreferrer">
              <MapPin />
              Directions
            </a>
          </Button>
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

      <section className="relative isolate bg-[#f4eee4]">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(137,44,48,0.12),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(190,145,76,0.16),transparent_30%)]" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-12 md:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:py-16">
          <div>
            <Breadcrumbs items={crumbs} />
            <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-primary">{category.eyebrow}</p>
            <h1 className="mt-4 font-serif text-5xl font-semibold leading-[0.95] tracking-[-0.03em] text-stone-950 sm:text-6xl lg:text-7xl">
              {category.h1}
            </h1>
            <div className="mt-6 max-w-2xl space-y-4 text-lg leading-8 text-stone-600">
              {category.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-12 rounded-full px-7 font-bold shadow-lg shadow-primary/15">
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
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold text-stone-700">
              {["100% authentic", "Below department store prices", "Open 7 days"].map((point) => (
                <li key={point} className="flex items-center gap-2">
                  <BadgeCheck className="size-4 text-primary" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[460px] overflow-hidden rounded-[2rem] border-[10px] border-white shadow-2xl shadow-stone-900/20">
            <Image
              src={category.image.src}
              alt={category.image.alt}
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#fffdf9] py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid gap-px overflow-hidden rounded-3xl border border-stone-200 bg-stone-200 md:grid-cols-3">
            {category.sections.map((section) => (
              <article key={section.heading} className="bg-[#f8f3eb] p-8 sm:p-10">
                <h2 className="font-serif text-3xl font-semibold leading-tight text-stone-950">{section.heading}</h2>
                <p className="mt-4 leading-7 text-stone-600">{section.body}</p>
              </article>
            ))}
          </div>

          {categoryBrands.length > 1 && (
            <div className="mt-14 border-y border-stone-200 py-8 text-center">
              <h2 className="text-[11px] font-bold uppercase tracking-[0.22em] text-stone-500">
                {category.label} brands at Joy Perfumes
              </h2>
              <ul className="mt-5 flex flex-wrap justify-center gap-x-7 gap-y-3">
                {categoryBrands.map((brand) => (
                  <li key={brand.slug}>
                    <Link
                      href={`/brands#${brand.slug}`}
                      className="font-serif text-xl font-semibold text-stone-700 transition-colors hover:text-primary sm:text-2xl"
                    >
                      {brand.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {category.review && (
            <figure className="mx-auto mt-16 max-w-3xl text-center">
              <div className="flex justify-center gap-1 text-[#c18a2f]" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="size-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-5 font-serif text-3xl font-semibold leading-snug text-stone-900">
                “{category.review.text}”
              </blockquote>
              <figcaption className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-stone-500">
                {category.review.author} · Google review
              </figcaption>
            </figure>
          )}
        </div>
      </section>

      <section className="bg-[#f8f3eb] py-20">
        <div className="mx-auto max-w-4xl px-4 md:px-6">
          <h2 className="text-center font-serif text-4xl font-semibold leading-none tracking-tight text-stone-950 sm:text-5xl">
            {category.label}: common questions
          </h2>
          <div className="mt-10 divide-y divide-stone-200 border-y border-stone-200">
            {category.faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left font-serif text-xl font-semibold text-stone-900 [&::-webkit-details-marker]:hidden">
                  <h3>{faq.question}</h3>
                  <span aria-hidden="true" className="text-2xl text-primary transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-3xl leading-7 text-stone-600">{faq.answer}</p>
              </details>
            ))}
          </div>

          <h2 className="mt-16 text-center text-[11px] font-bold uppercase tracking-[0.22em] text-stone-500">Keep exploring</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/${item.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-stone-200 bg-white px-5 py-4 font-bold text-stone-800 transition-colors hover:border-primary/40 hover:text-primary"
              >
                {item.label}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <VisitStrip />
    </>
  )
}
