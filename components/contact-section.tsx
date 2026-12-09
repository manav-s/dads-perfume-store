import { siteConfig, storeHours } from "@/lib/site"
import { btnGhost, btnGold, h2Class } from "@/lib/ui"

export function ContactSection() {
  return (
    <section id="visit" className="border-t border-line py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <h2 className={h2Class}>Visit the store</h2>

          <address className="mt-8 not-italic leading-8 text-mute">
            <span className="text-paper">{siteConfig.address.street}</span> {siteConfig.crossStreet}
            <br />
            {siteConfig.address.locality}, {siteConfig.address.region} {siteConfig.address.postalCode}
          </address>

          <table className="mt-8 w-full max-w-sm text-sm">
            <tbody>
              {storeHours.map((hours) => (
                <tr key={hours.day} className="border-b border-line last:border-0">
                  <th scope="row" className="py-2.5 text-left font-light text-mute">{hours.day}</th>
                  <td className="py-2.5 text-right text-paper">{hours.time}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="mt-8 leading-8 text-mute">
            Call <a href={siteConfig.phoneHref} className="text-paper hover:text-gold">{siteConfig.phoneDisplay}</a>
            <br />
            Text <a href={siteConfig.textHref} className="text-paper hover:text-gold">{siteConfig.textDisplay}</a> to check if a bottle is in stock
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <a href={siteConfig.phoneHref} className={btnGold}>Call the store</a>
            <a href={siteConfig.directionsUrl} target="_blank" rel="noreferrer" className={btnGhost}>Directions</a>
          </div>
        </div>

        <div className="min-h-[420px] overflow-hidden border border-line">
          <iframe
            title="Map showing Joy Perfumes in Ridgewood, Queens"
            width="100%"
            height="100%"
            className="min-h-[420px] [filter:grayscale(1)_invert(0.92)_contrast(0.9)]"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://maps.google.com/maps?q=Joy+Perfumes,+18-12+Weirfield+St,+Ridgewood,+NY+11385&t=&z=15&ie=UTF8&iwloc=&output=embed"
          />
        </div>
      </div>
    </section>
  )
}
