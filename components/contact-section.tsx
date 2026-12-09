import { Clock3, MapPin, MessageCircle, Navigation, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { siteConfig, storeHours } from "@/lib/site"

export function ContactSection() {
  return (
    <section id="contact" className="bg-[#fffdf9] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">Visit Joy Perfumes</p>
            <h2 className="mt-4 font-serif text-5xl font-semibold leading-none tracking-tight text-stone-950 sm:text-6xl">
              Smell the difference in person.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-stone-600">
              Stop by our Ridgewood store and let us help you compare fragrances, discover something new, or find a thoughtful gift.
            </p>

            <div className="mt-10 space-y-6 border-y border-stone-200 py-8">
              <div className="flex gap-4">
                <MapPin className="mt-1 size-5 shrink-0 text-primary" />
                <div>
                  <h3 className="font-bold text-stone-900">Address</h3>
                  <address className="mt-1 not-italic leading-7 text-stone-600">
                    {siteConfig.address.street}<br />
                    {siteConfig.address.locality}, {siteConfig.address.region} {siteConfig.address.postalCode}
                  </address>
                  <p className="mt-1 text-sm text-stone-500">At the corner of Myrtle Avenue</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Phone className="mt-1 size-5 shrink-0 text-primary" />
                <div>
                  <h3 className="font-bold text-stone-900">Call us</h3>
                  <a href={siteConfig.phoneHref} className="mt-1 inline-block text-stone-600 underline decoration-stone-300 underline-offset-4 hover:text-primary">
                    {siteConfig.phoneDisplay}
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <Clock3 className="mt-1 size-5 shrink-0 text-primary" />
                <div className="w-full">
                  <h3 className="font-bold text-stone-900">Store hours</h3>
                  <dl className="mt-3 grid gap-2 text-sm">
                    {storeHours.map((hours) => (
                      <div key={hours.day} className="flex justify-between gap-4 border-b border-stone-100 pb-2 last:border-0">
                        <dt className="font-semibold text-stone-500">{hours.shortDay}</dt>
                        <dd className="font-semibold text-stone-800">{hours.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-12 rounded-full px-7 font-bold">
                <a href={siteConfig.phoneHref}>
                  <Phone />
                  Call the store
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-12 rounded-full border-stone-300 px-7 font-bold">
                <a href={siteConfig.textHref}>
                  <MessageCircle />
                  Text us
                </a>
              </Button>
            </div>
            <a
              href={siteConfig.directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-stone-600 underline decoration-stone-300 underline-offset-4 hover:text-primary"
            >
              <Navigation className="size-4" />
              Get directions
            </a>
          </div>

          <div className="min-h-[540px] overflow-hidden rounded-[2rem] border-8 border-[#f4eee4] shadow-xl">
            <iframe
              title="Map showing Joy Perfumes in Ridgewood, Queens"
              width="100%"
              height="100%"
              className="min-h-[540px]"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://maps.google.com/maps?q=Joy+Perfumes,+18-12+Weirfield+St,+Ridgewood,+NY+11385&t=&z=15&ie=UTF8&iwloc=&output=embed"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
