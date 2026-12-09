import { type Fragrance, fragranceId } from "@/lib/fragrances"
import { siteConfig } from "@/lib/site"

function askHref(f: Fragrance) {
  return `${siteConfig.textHref}?&body=${encodeURIComponent(`Hi, do you have ${f.brand} ${f.name}?`)}`
}

export function FragranceList({ items }: { items: Fragrance[] }) {
  return (
    <ul className="grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((f) => (
        <li key={fragranceId(f)} id={fragranceId(f)} className="scroll-mt-32 border-b border-line py-6">
          <p className="text-xs uppercase tracking-[0.16em] text-gold">{f.brand}</p>
          <h3 className="mt-1 font-serif text-2xl leading-tight text-paper">{f.name}</h3>
          <p className="mt-2 text-sm leading-6 text-mute">{f.scent}</p>
          <a href={askHref(f)} className="mt-3 inline-block text-xs uppercase tracking-[0.14em] text-mute underline-offset-4 hover:text-gold hover:underline">
            Text to check stock
          </a>
        </li>
      ))}
    </ul>
  )
}
