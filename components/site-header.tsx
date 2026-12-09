import Link from "next/link"
import { Phone } from "lucide-react"
import { navLinks, siteConfig } from "@/lib/site"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-stone-200 bg-white">
      <div className="bg-primary px-4 py-1.5 text-center text-xs font-medium text-white">
        {siteConfig.address.street} {siteConfig.crossStreet}, Ridgewood · Mon–Sat 10:30–8 · Sun 11–6:30
      </div>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 md:px-6">
        <Link href="/" className="text-xl font-extrabold tracking-tight text-stone-950" aria-label="Joy Perfumes home">
          Joy Perfumes
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-stone-700 xl:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-primary">
              {link.label}
            </Link>
          ))}
          <Link href="/#visit" className="hover:text-primary">Hours &amp; Location</Link>
        </nav>

        <a
          href={siteConfig.phoneHref}
          className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary/90"
        >
          <Phone className="size-4" />
          {siteConfig.phoneDisplay}
        </a>
      </div>
      <nav className="border-t border-stone-200 xl:hidden" aria-label="Shop by category">
        <div className="mx-auto flex max-w-6xl gap-5 overflow-x-auto whitespace-nowrap px-4 py-2 text-[13px] font-medium text-stone-700 [scrollbar-width:none]">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-primary">
              {link.label}
            </Link>
          ))}
          <Link href="/#visit" className="hover:text-primary">Hours &amp; Location</Link>
        </div>
      </nav>
    </header>
  )
}
