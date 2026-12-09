import Image from "next/image"
import { MapPin, MessageCircle, Phone, Star } from "lucide-react"
import { siteConfig } from "@/lib/site"

export function HeroSection() {
  return (
    <section className="border-b border-stone-200">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-10 md:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:py-14">
        <div>
          <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-stone-950 sm:text-5xl lg:text-6xl">
            Perfume and cologne in Ridgewood, Queens
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-stone-700">
            Authentic designer fragrances and Lattafa, for less than department store prices.
            Family owned on Weirfield Street since {siteConfig.foundingYear}.
          </p>

          <a
            href={siteConfig.reviewsUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm text-stone-700 hover:text-primary"
          >
            <span className="flex text-amber-500" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-current" />
              ))}
            </span>
            <span>
              <strong className="text-stone-950">{siteConfig.googleRating}</strong> on Google ·{" "}
              {siteConfig.googleReviewCount} reviews
            </span>
          </a>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={siteConfig.phoneHref} className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-primary/90">
              <Phone className="size-4" />
              Call {siteConfig.phoneDisplay}
            </a>
            <a href={siteConfig.textHref} className="inline-flex items-center gap-2 rounded-md border border-stone-300 px-5 py-3 text-sm font-semibold text-stone-900 hover:border-stone-500">
              <MessageCircle className="size-4" />
              Text {siteConfig.textDisplay}
            </a>
            <a href={siteConfig.directionsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-md border border-stone-300 px-5 py-3 text-sm font-semibold text-stone-900 hover:border-stone-500">
              <MapPin className="size-4" />
              Directions
            </a>
          </div>
        </div>

        <figure>
          <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-stone-100 lg:aspect-[5/6]">
            <Image
              src="/images/storefront.jpg"
              alt="The Joy Perfumes & Style storefront at 18-12 Weirfield Street in Ridgewood, Queens"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-2 text-xs text-stone-500">
            {siteConfig.address.street}, {siteConfig.crossStreet}
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
