import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { categories } from "@/lib/categories"
import { brands, siteConfig } from "@/lib/site"

const photos = [
  {
    src: "/images/gallery1.jpg",
    alt: "Yves Saint Laurent Y, YSL MYSLF, Valentino and Armani colognes at Joy Perfumes in Ridgewood",
    caption: "Designer cologne: YSL, Valentino, Armani",
  },
  {
    src: "/images/gallery2.jpg",
    alt: "Lattafa Yara, Fakhar and Hayaati Gold Elixir perfumes on the counter at Joy Perfumes in Ridgewood",
    caption: "Lattafa: Yara, Fakhar, Hayaati",
  },
]

export function GallerySection() {
  return (
    <section id="shop" className="border-b border-stone-200 py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <h2 className="text-3xl font-extrabold tracking-tight text-stone-950 sm:text-4xl">What we carry</h2>

        <div className="mt-8 grid items-center gap-10 lg:grid-cols-2">
          <div className="grid grid-cols-2 gap-3">
            {photos.map((photo) => (
              <figure key={photo.src}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-stone-100">
                  <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover" />
                </div>
                <figcaption className="mt-2 text-xs text-stone-500">{photo.caption}</figcaption>
              </figure>
            ))}
          </div>

          <div>
            <ul className="divide-y divide-stone-200 border-y border-stone-200">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link href={`/${category.slug}`} className="group flex items-center justify-between gap-4 py-4">
                    <span>
                      <span className="block font-semibold text-stone-950 group-hover:text-primary">{category.label}</span>
                      <span className="mt-0.5 block text-sm text-stone-600">{category.summary}</span>
                    </span>
                    <ArrowRight className="size-4 shrink-0 text-stone-400 group-hover:text-primary" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="font-semibold text-stone-950">Brands</h3>
            <p className="mt-2 leading-7 text-stone-700">
              {brands.map((brand, i) => (
                <span key={brand.slug}>
                  <Link href={`/brands#${brand.slug}`} className="hover:text-primary hover:underline">{brand.name}</Link>
                  {i < brands.length - 1 ? ", " : ""}
                </span>
              ))}
              , and more.
            </p>
            <p className="mt-4 leading-7 text-stone-700">
              Don&apos;t see what you want? Call or text us. If it&apos;s not on the shelf we can usually order it.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-stone-950">About the store</h3>
            <p className="mt-2 leading-7 text-stone-700">
              Joy Perfumes has been on Weirfield Street since {siteConfig.foundingYear}. It&apos;s a family business,
              and every bottle we sell is authentic. Tell us what you like, or who you&apos;re shopping for, and we&apos;ll
              help you pick.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
