import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { categories } from "@/lib/categories"

const images = [
  {
    src: "/images/gallery2.jpg",
    alt: "Lattafa Yara, Fakhar and Hayaati Gold Elixir Arabic perfumes on the counter at Joy Perfumes in Ridgewood",
    className: "md:col-span-7 md:row-span-2",
  },
  {
    src: "/images/gallery1.jpg",
    alt: "Designer colognes from Yves Saint Laurent, Valentino and Armani at Joy Perfumes in Ridgewood",
    className: "md:col-span-5",
  },
  {
    src: "/images/gallery6.jpg",
    alt: "Joy Perfumes & Style holiday deals flyer: stop by in store at Weirfield Street, corner of Myrtle Avenue",
    className: "md:col-span-5",
  },
]

export function GallerySection() {
  return (
    <section id="collection" className="bg-stone-950 py-24 text-white sm:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-12 flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#d7ab67]">Inside the store</p>
            <h2 className="mt-4 font-serif text-5xl font-semibold leading-none tracking-tight sm:text-6xl">
              Find your next signature scent.
            </h2>
          </div>
          <p className="max-w-md leading-7 text-stone-400">
            Explore designer classics, new releases, rich oud fragrances, gift sets, and options for every budget.
          </p>
        </div>

        <div className="grid auto-rows-[300px] gap-4 md:grid-cols-12 md:auto-rows-[260px]">
          {images.map((image) => (
            <figure key={image.src} className={`group relative overflow-hidden rounded-2xl ${image.className}`}>
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 768px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
            </figure>
          ))}
        </div>

        <h3 className="mt-14 text-xs font-bold uppercase tracking-[0.22em] text-[#d7ab67]">Shop by category</h3>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/${category.slug}`}
              className="group flex items-center justify-between rounded-2xl border border-white/15 px-5 py-5 font-serif text-2xl font-semibold transition-colors hover:border-[#d7ab67] hover:text-[#d7ab67]"
            >
              {category.label}
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
