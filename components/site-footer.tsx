import Link from "next/link"
import { Facebook, Instagram, MapPin, MessageCircle, Phone } from "lucide-react"
import { navLinks, siteConfig, storeHours } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer className="bg-stone-950 pb-40 pt-16 text-white lg:pb-16">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_0.7fr_1fr_0.6fr]">
          <div>
            <Link href="/" className="font-serif text-4xl font-semibold">Joy Perfumes</Link>
            <p className="mt-4 max-w-sm text-sm leading-7 text-stone-400">
              Authentic designer fragrances, thoughtful guidance, and neighborhood service in Ridgewood, Queens.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#d7ab67]">Shop</h2>
            <nav className="mt-5 flex flex-col gap-3 text-sm text-stone-400" aria-label="Shop by category">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} className="hover:text-white">{link.label}</Link>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#d7ab67]">Explore</h2>
            <nav className="mt-5 flex flex-col gap-3 text-sm text-stone-400" aria-label="Footer navigation">
              <Link href="/#about" className="hover:text-white">Our story</Link>
              <Link href="/#collection" className="hover:text-white">Collection</Link>
              <Link href="/#reviews" className="hover:text-white">Reviews</Link>
              <Link href="/#faq" className="hover:text-white">FAQ</Link>
              <Link href="/#contact" className="hover:text-white">Visit us</Link>
            </nav>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#d7ab67]">Find us</h2>
            <div className="mt-5 space-y-4 text-sm leading-6 text-stone-400">
              <a href={siteConfig.phoneHref} className="flex gap-3 hover:text-white">
                <Phone className="mt-0.5 size-4 shrink-0" />
                {siteConfig.phoneDisplay}
              </a>
              <a href={siteConfig.textHref} className="flex gap-3 hover:text-white">
                <MessageCircle className="mt-0.5 size-4 shrink-0" />
                Text {siteConfig.textDisplay}
              </a>
              <a href={siteConfig.directionsUrl} target="_blank" rel="noreferrer" className="flex gap-3 hover:text-white">
                <MapPin className="mt-0.5 size-4 shrink-0" />
                <span>{siteConfig.address.street}<br />Ridgewood, NY 11385</span>
              </a>
              <p className="pl-7 text-xs leading-5">
                Mon–Sat {storeHours[0].time}<br />Sun {storeHours[6].time}
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#d7ab67]">Follow</h2>
            <div className="mt-5 flex gap-3">
              <a href={siteConfig.social.facebook} target="_blank" rel="noreferrer" className="flex size-10 items-center justify-center rounded-full border border-white/15 text-stone-300 transition-colors hover:border-white/40 hover:text-white">
                <Facebook className="size-4" />
                <span className="sr-only">Facebook</span>
              </a>
              <a href={siteConfig.social.instagram} target="_blank" rel="noreferrer" className="flex size-10 items-center justify-center rounded-full border border-white/15 text-stone-300 transition-colors hover:border-white/40 hover:text-white">
                <Instagram className="size-4" />
                <span className="sr-only">Instagram</span>
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-8 text-xs text-stone-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Joy Perfumes. All rights reserved.</p>
          <p>Family owned and operated since 2005.</p>
        </div>
      </div>
    </footer>
  )
}
