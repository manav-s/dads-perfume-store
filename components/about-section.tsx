import Link from "next/link"
import { Gift, Search, ShieldCheck } from "lucide-react"

const brands = [
  ["Armani", "armani"],
  ["Gucci", "gucci"],
  ["Dior", "dior"],
  ["Versace", "versace"],
  ["Prada", "prada"],
  ["Valentino", "valentino"],
  ["YSL", "ysl"],
  ["Givenchy", "givenchy"],
  ["Lancôme", "lancome"],
  ["Coach", "coach"],
  ["Ralph Lauren", "ralph-lauren"],
  ["Dolce & Gabbana", "dolce-gabbana"],
  ["Lattafa", "lattafa"],
] as const

const services = [
  {
    icon: ShieldCheck,
    title: "Authenticity first",
    description: "Every bottle on our shelves is an original, genuine fragrance.",
  },
  {
    icon: Search,
    title: "A scent for everyone",
    description: "From everyday signatures to special-occasion and hard-to-find scents.",
  },
  {
    icon: Gift,
    title: "Easy gifting",
    description: "Tell us who you are shopping for and we will help you find the right match.",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="bg-[#fffdf9] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid items-end gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">A Ridgewood original</p>
            <h2 className="mt-4 font-serif text-5xl font-semibold leading-none tracking-tight text-stone-950 sm:text-6xl">
              The kind of service you remember.
            </h2>
          </div>
          <div className="space-y-5 text-lg leading-8 text-stone-600">
            <p>
              Joy Perfumes has helped neighbors find fragrances they love since 2005. Our shelves pair celebrated designer names with approachable prices and honest, one-on-one guidance.
            </p>
            <p>
              If the scent you want is not in store, ask us. We will do our best to personally order it for you.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-stone-200 bg-stone-200 md:grid-cols-3">
          {services.map((service) => (
            <article key={service.title} className="bg-[#f8f3eb] p-8 sm:p-10">
              <service.icon className="size-7 text-primary" />
              <h3 className="mt-7 font-serif text-2xl font-semibold text-stone-950">{service.title}</h3>
              <p className="mt-3 leading-7 text-stone-600">{service.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-14 border-y border-stone-200 py-8">
          <h2 className="mb-5 text-center text-[11px] font-bold uppercase tracking-[0.22em] text-stone-500">
            <Link href="/brands" className="hover:text-primary">Shop beloved designer brands</Link>
          </h2>
          <div className="flex flex-wrap justify-center gap-x-7 gap-y-3">
            {brands.map(([brand, slug]) => (
              <Link key={slug} href={`/brands#${slug}`} className="font-serif text-xl font-semibold text-stone-700 transition-colors hover:text-primary sm:text-2xl">
                {brand}
              </Link>
            ))}
          </div>
        </div>

        <p className="mx-auto mt-10 max-w-3xl text-center leading-7 text-stone-500">
          Proudly serving fragrance lovers across Ridgewood, Bushwick, Glendale, Maspeth,
          Middle Village, and the surrounding Queens and Brooklyn neighborhoods.
        </p>
      </div>
    </section>
  )
}
