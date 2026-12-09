import Link from "next/link"
import { navLinks, siteConfig, storeHours } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer className="border-t border-stone-200 bg-stone-50 pb-32 pt-12 text-sm text-stone-600 lg:pb-12">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:grid-cols-2 md:px-6 lg:grid-cols-4">
        <div>
          <p className="text-base font-extrabold text-stone-950">Joy Perfumes</p>
          <p className="mt-2 leading-6">
            Family-owned perfume store in Ridgewood, Queens since {siteConfig.foundingYear}.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-stone-950">Shop</h2>
          <ul className="mt-3 space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-primary">{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-semibold text-stone-950">Visit</h2>
          <address className="mt-3 not-italic leading-6">
            {siteConfig.address.street}
            <br />
            {siteConfig.address.locality}, {siteConfig.address.region} {siteConfig.address.postalCode}
            <br />
            <a href={siteConfig.directionsUrl} target="_blank" rel="noreferrer" className="text-primary hover:underline">
              Directions
            </a>
          </address>
          <p className="mt-3 leading-6">
            Mon–Sat {storeHours[0].time}
            <br />
            Sun {storeHours[6].time}
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-stone-950">Contact</h2>
          <ul className="mt-3 space-y-2">
            <li>
              Call <a href={siteConfig.phoneHref} className="text-stone-950 hover:text-primary">{siteConfig.phoneDisplay}</a>
            </li>
            <li>
              Text <a href={siteConfig.textHref} className="text-stone-950 hover:text-primary">{siteConfig.textDisplay}</a>
            </li>
            <li>
              <a href={siteConfig.social.instagram} target="_blank" rel="noreferrer" className="hover:text-primary">Instagram</a>
              {" · "}
              <a href={siteConfig.social.facebook} target="_blank" rel="noreferrer" className="hover:text-primary">Facebook</a>
            </li>
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl px-4 text-xs text-stone-500 md:px-6">
        © {new Date().getFullYear()} Joy Perfumes &amp; Style
      </p>
    </footer>
  )
}
