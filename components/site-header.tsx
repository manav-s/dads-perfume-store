import Link from "next/link"
import { navLinks, siteConfig } from "@/lib/site"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-line bg-night/95 backdrop-blur">
      <div className="bg-sign px-4 py-1.5 text-center text-xs tracking-wide text-white">
        {siteConfig.address.street} {siteConfig.crossStreet} · Open 7 days
        <span className="hidden sm:inline"> · Mon–Sat 10:30–8 · Sun 11–6:30</span>
      </div>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 md:h-[72px] md:px-10">
        <Link href="/" className="font-serif text-2xl tracking-wide text-paper md:text-[26px]" aria-label="Joy Perfumes home">
          Joy Perfumes
        </Link>

        <nav className="hidden items-center gap-8 text-xs uppercase tracking-[0.16em] text-mute xl:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="transition-colors hover:text-paper">
              {link.label}
            </Link>
          ))}
          <Link href="/#visit" className="transition-colors hover:text-paper">Visit</Link>
        </nav>

        <a href={siteConfig.phoneHref} className="text-sm tracking-wide text-gold hover:text-paper">
          {siteConfig.phoneDisplay}
        </a>
      </div>
      <nav className="border-t border-line xl:hidden" aria-label="Shop by category">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-x-5 gap-y-1.5 whitespace-nowrap px-4 py-2.5 text-[11px] uppercase tracking-[0.14em] text-mute [scrollbar-width:none]">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-paper">
              {link.label}
            </Link>
          ))}
          <Link href="/#visit" className="hover:text-paper">Visit</Link>
        </div>
      </nav>
    </header>
  )
}
