import Image from "next/image"
import { siteConfig } from "@/lib/site"
import { btnGhost, btnGold } from "@/lib/ui"

export function HeroSection() {
  return (
    <section className="grid lg:min-h-[calc(100svh-108px)] lg:grid-cols-2">
      <div className="flex flex-col justify-center px-5 py-14 md:px-10 lg:py-20 lg:pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] lg:pr-16">
        <h1 className="font-serif text-[52px] leading-[0.95] tracking-[-0.01em] text-paper sm:text-7xl xl:text-[96px]">
          Designer perfume in Ridgewood, <em className="text-gold">for less.</em>
        </h1>
        <p className="mt-7 max-w-md text-lg leading-8 text-mute">
          A family-owned fragrance shop in Queens since {siteConfig.foundingYear}. Authentic designer bottles and
          Lattafa, priced below the department store.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a href={siteConfig.phoneHref} className={btnGold}>Call the store</a>
          <a href={siteConfig.directionsUrl} target="_blank" rel="noreferrer" className={btnGhost}>Directions</a>
        </div>

        <dl className="mt-12 grid max-w-lg grid-cols-2 gap-8 text-sm leading-6 text-mute">
          <div>
            <dt className="text-paper">{siteConfig.address.street}</dt>
            <dd>{siteConfig.crossStreet}, Ridgewood</dd>
          </div>
          <div>
            <dt className="text-paper">Open 7 days</dt>
            <dd>Mon–Sat 10:30–8 · Sun 11–6:30</dd>
          </div>
        </dl>
        <a href={siteConfig.reviewsUrl} target="_blank" rel="noreferrer" className="mt-8 text-sm text-mute hover:text-paper">
          <span className="tracking-[0.2em] text-gold">★★★★★</span>{" "}
          <span className="text-paper">{siteConfig.googleRating}</span> from {siteConfig.googleReviewCount} Google reviews
        </a>
      </div>

      <div className="relative aspect-[4/5] lg:aspect-auto">
        <Image
          src="/images/gallery1.jpg"
          alt="Yves Saint Laurent Y, YSL MYSLF, Valentino and Armani colognes on the counter at Joy Perfumes in Ridgewood, Queens"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
    </section>
  )
}
