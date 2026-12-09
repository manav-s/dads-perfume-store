import Link from "next/link"
import { popularPath } from "@/lib/fragrances"
import { navLinks, siteConfig, storeHours } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer className="border-t border-line pb-32 pt-16 text-sm leading-7 text-mute lg:pb-16">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:grid-cols-2 md:px-10 lg:grid-cols-4">
        <div>
          <p className="font-serif text-2xl text-paper">Joy Perfumes</p>
          <p className="mt-3">Joy Perfumes &amp; Style. A family-owned perfume store in Ridgewood, Queens since {siteConfig.foundingYear}.</p>
        </div>

        <div>
          <h2 className="text-xs uppercase tracking-[0.2em] text-gold">Shop</h2>
          <ul className="mt-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-paper">{link.label}</Link>
              </li>
            ))}
            <li>
              <Link href={popularPath} className="hover:text-paper">Popular Perfumes</Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xs uppercase tracking-[0.2em] text-gold">Visit</h2>
          <address className="mt-4 not-italic">
            {siteConfig.address.street}
            <br />
            {siteConfig.address.locality}, {siteConfig.address.region} {siteConfig.address.postalCode}
          </address>
          <p className="mt-2">
            Mon–Sat {storeHours[0].time}
            <br />
            Sun {storeHours[6].time}
          </p>
        </div>

        <div>
          <h2 className="text-xs uppercase tracking-[0.2em] text-gold">Contact</h2>
          <p className="mt-4">
            Call <a href={siteConfig.phoneHref} className="text-paper hover:text-gold">{siteConfig.phoneDisplay}</a>
            <br />
            Text <a href={siteConfig.textHref} className="text-paper hover:text-gold">{siteConfig.textDisplay}</a>
            <br />
            <a href={siteConfig.social.instagram} target="_blank" rel="noreferrer" className="hover:text-paper">Instagram</a>
            {" · "}
            <a href={siteConfig.social.facebook} target="_blank" rel="noreferrer" className="hover:text-paper">Facebook</a>
          </p>
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-7xl px-5 text-xs md:px-10">© {new Date().getFullYear()} Joy Perfumes &amp; Style</p>
    </footer>
  )
}
