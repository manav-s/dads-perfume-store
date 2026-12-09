import Link from "next/link"
import { MessageCircle, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { navLinks, siteConfig } from "@/lib/site"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-stone-200/80 bg-[#fbf8f2]/95 backdrop-blur">
      <div className="bg-primary px-4 py-2 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-foreground sm:text-xs">
        Family owned in Ridgewood, Queens · Open 7 days a week
      </div>
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 md:px-6">
        <Link href="/" className="group flex items-baseline gap-2" aria-label="Joy Perfumes home">
          <span className="font-serif text-3xl font-semibold tracking-tight text-stone-950 transition-colors group-hover:text-primary">
            Joy Perfumes
          </span>
          <span className="hidden text-[10px] font-bold uppercase tracking-[0.22em] text-primary/70 sm:inline">
            Since 2005
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-semibold text-stone-700 xl:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="transition-colors hover:text-primary">
              {link.label}
            </Link>
          ))}
          <Link href="/#contact" className="transition-colors hover:text-primary">Visit</Link>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" className="hidden rounded-full text-stone-700 md:inline-flex xl:hidden 2xl:inline-flex">
            <a href={siteConfig.textHref}>
              <MessageCircle />
              Text us
            </a>
          </Button>
          <Button asChild className="rounded-full px-5 shadow-sm">
            <a href={siteConfig.phoneHref}>
              <Phone />
              <span className="hidden sm:inline">Call the store</span>
              <span className="sm:hidden">Call</span>
            </a>
          </Button>
        </div>
      </div>
      <nav className="border-t border-stone-200/80 xl:hidden" aria-label="Shop by category">
        <div className="mx-auto flex max-w-7xl gap-5 overflow-x-auto whitespace-nowrap px-4 py-2.5 text-xs font-bold text-stone-700 [scrollbar-width:none]">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-primary">
              {link.label}
            </Link>
          ))}
          <Link href="/#contact" className="hover:text-primary">Visit</Link>
        </div>
      </nav>
    </header>
  )
}
