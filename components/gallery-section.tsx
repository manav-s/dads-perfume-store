import Image from "next/image"
import Link from "next/link"
import { popularPath } from "@/lib/fragrances"
import { brands, siteConfig } from "@/lib/site"
import { h2Class } from "@/lib/ui"

const cards = [
  {
    href: "/mens-cologne",
    title: "Men's cologne",
    detail: "YSL, Armani, Valentino, Dior",
    src: "/images/gallery1.jpg",
    alt: "Designer colognes from Yves Saint Laurent, Valentino and Armani at Joy Perfumes in Ridgewood",
  },
  {
    href: "/lattafa-arabic-perfume",
    title: "Lattafa & oud",
    detail: "Yara, Fakhar, Hayaati",
    src: "/images/gallery2.jpg",
    alt: "Lattafa Yara, Fakhar and Hayaati Gold Elixir Arabic perfumes on the counter at Joy Perfumes in Ridgewood",
  },
  {
    href: "/womens-perfume",
    title: "Women's perfume",
    detail: "Dior, Lancôme, Gucci, Prada",
    src: "/images/storefront.jpg",
    alt: "The Joy Perfumes & Style storefront on Weirfield Street, with windows full of perfume",
  },
]

export function GallerySection() {
  return (
    <section id="shop" className="border-t border-line py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className={h2Class}>What&apos;s on the shelves</h2>
          <Link href={popularPath} className="text-xs uppercase tracking-[0.16em] text-gold hover:text-paper">
            50 popular perfumes &amp; colognes →
          </Link>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => (
            <Link key={card.href} href={card.href} className="group relative block aspect-[3/4] overflow-hidden">
              <Image
                src={card.src}
                alt={card.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-6 pt-20">
                <p className="font-serif text-2xl text-paper">{card.title}</p>
                <p className="mt-1 text-sm text-stone-300">{card.detail}</p>
              </div>
            </Link>
          ))}
          <Link href="/perfume-gift-sets" className="group flex aspect-[3/4] flex-col justify-end bg-sign p-6 transition-colors hover:bg-[#8f1023]">
            <p className="font-serif text-4xl leading-none text-white">Gift sets</p>
            <p className="mt-3 text-sm text-white/80">Designer and Lattafa sets for him and her. They sell out before the holidays.</p>
            <p className="mt-6 text-xs uppercase tracking-[0.16em] text-white">See gift sets →</p>
          </Link>
        </div>

        <div className="mt-20 grid gap-12 border-t border-line pt-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-gold">Brands we carry</h3>
            <p className="mt-5 font-serif text-2xl leading-[1.6] text-paper/90 sm:text-[28px]">
              {brands.map((brand, i) => (
                <span key={brand.slug}>
                  <Link href={`/brands#${brand.slug}`} className="transition-colors hover:text-gold">{brand.name}</Link>
                  {i < brands.length - 1 ? <span className="text-mute"> · </span> : null}
                </span>
              ))}
            </p>
          </div>
          <div className="text-base leading-8 text-mute">
            <h3 className="text-xs uppercase tracking-[0.2em] text-gold">About the store</h3>
            <p className="mt-5">
              Joy Perfumes has been on Weirfield Street since {siteConfig.foundingYear}. It&apos;s a family business, and
              every bottle we sell is authentic.
            </p>
            <p className="mt-4">
              Tell us what you like, or who you&apos;re shopping for, and we&apos;ll help you pick. If it&apos;s not on the
              shelf, we can usually order it.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
