import { siteConfig, storeHours } from "@/lib/site"

export function ContactSection() {
  return (
    <section id="visit" className="py-14 lg:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:px-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-stone-950 sm:text-4xl">Hours &amp; location</h2>

          <address className="mt-6 not-italic leading-7 text-stone-800">
            {siteConfig.address.street} ({siteConfig.crossStreet})
            <br />
            {siteConfig.address.locality}, {siteConfig.address.region} {siteConfig.address.postalCode}
          </address>
          <a href={siteConfig.directionsUrl} target="_blank" rel="noreferrer" className="mt-1 inline-block text-sm font-semibold text-primary hover:underline">
            Get directions →
          </a>

          <table className="mt-6 w-full max-w-sm text-sm">
            <tbody>
              {storeHours.map((hours) => (
                <tr key={hours.day} className="border-b border-stone-200 last:border-0">
                  <th scope="row" className="py-2 text-left font-medium text-stone-600">{hours.day}</th>
                  <td className="py-2 text-right text-stone-950">{hours.time}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="mt-6 leading-7 text-stone-800">
            Call <a href={siteConfig.phoneHref} className="font-semibold text-primary hover:underline">{siteConfig.phoneDisplay}</a>
            <br />
            Text <a href={siteConfig.textHref} className="font-semibold text-primary hover:underline">{siteConfig.textDisplay}</a>
          </p>
        </div>

        <div className="min-h-[420px] overflow-hidden rounded-md border border-stone-200">
          <iframe
            title="Map showing Joy Perfumes in Ridgewood, Queens"
            width="100%"
            height="100%"
            className="min-h-[420px]"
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
