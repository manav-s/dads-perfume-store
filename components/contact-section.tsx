import { MapPin, Phone, Clock } from "lucide-react"
import { Card } from "@/components/ui/card"

export function ContactSection() {
  const hours = [
    { day: "Monday", time: "10:30 AM – 8:00 PM" },
    { day: "Tuesday", time: "10:30 AM – 8:00 PM" },
    { day: "Wednesday", time: "10:30 AM – 8:00 PM" },
    { day: "Thursday", time: "10:30 AM – 8:00 PM" },
    { day: "Friday", time: "10:30 AM – 8:00 PM" },
    { day: "Saturday", time: "10:30 AM – 8:00 PM" },
    { day: "Sunday", time: "11:00 AM – 6:30 PM" },
  ]

  return (
    <section id="contact" className="w-full py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-24 items-start">
          <div className="space-y-10">
            <div className="space-y-4">
              <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm text-muted-foreground font-medium uppercase tracking-widest">
                Visit Us
              </div>
              <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl">Stop By Today</h2>
              <p className="text-muted-foreground text-lg">
                We're conveniently located in Ridgewood. Come smell the collection for yourself.
              </p>
            </div>
            
            <div className="grid gap-8">
              <div className="flex items-start gap-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-slate-100 text-primary">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-xl">Address</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    1812 Weirfield Street<br />
                    Ridgewood, NY 11385
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-slate-100 text-primary">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-xl">Phone</h3>
                  <p className="text-muted-foreground">
                    <a href="tel:+17184970077" className="hover:text-primary transition-colors underline decoration-muted-foreground/30 underline-offset-4">
                      +1 718-497-0077
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-slate-100 text-primary">
                  <Clock className="w-6 h-6" />
                </div>
                <div className="space-y-3 w-full">
                  <h3 className="font-bold text-xl">Opening Hours</h3>
                  <Card className="p-4 border-0 shadow-lg bg-slate-50">
                    <div className="space-y-2">
                      {hours.map((h) => (
                        <div key={h.day} className="flex justify-between text-sm items-center border-b border-slate-200/60 last:border-0 pb-2 last:pb-0">
                          <span className="text-slate-600 font-medium">{h.day}</span>
                          <span className="text-slate-900 font-bold">{h.time}</span>
                        </div>
                      ))}
                    </div>
                  </Card>
                </div>
              </div>
            </div>
          </div>
          
          <div className="w-full h-[600px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white relative">
            <iframe 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: "grayscale(20%) contrast(1.1)" }} 
              loading="lazy" 
              src="https://maps.google.com/maps?q=1812+Weirfield+Street+Ridgewood+NY+11385&t=&z=15&ie=UTF8&iwloc=&output=embed"
            ></iframe>
            <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-black/10 rounded-3xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
