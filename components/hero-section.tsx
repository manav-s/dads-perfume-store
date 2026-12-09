import Image from "next/image"
import Link from "next/link"
import { ArrowRight, BadgeCheck, MapPin, MessageCircle, Phone, Sparkles, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { GoogleReviewsMark } from "@/components/google-reviews-mark"
import { siteConfig } from "@/lib/site"

export function HeroSection() {
  return (
    <section className="relative isolate bg-[#f4eee4]">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(137,44,48,0.12),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(190,145,76,0.16),transparent_30%)]" />
      <div className="mx-auto grid min-h-[720px] max-w-7xl items-center gap-14 px-4 py-16 md:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
        <div className="max-w-3xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-primary shadow-sm">
            <Sparkles className="size-4" />
            Perfume &amp; cologne store · Ridgewood, Queens
          </div>

          <h1 className="max-w-4xl font-serif text-5xl font-semibold leading-[0.95] tracking-[-0.035em] text-stone-950 sm:text-6xl md:text-7xl lg:text-[5.4rem]">
            Designer perfume in Ridgewood, without the department store markup.
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-stone-600 md:text-xl">
            Discover authentic <Link href="/womens-perfume" className="underline decoration-stone-300 underline-offset-4 hover:text-primary">women&apos;s perfume</Link>, <Link href="/mens-cologne" className="underline decoration-stone-300 underline-offset-4 hover:text-primary">men&apos;s cologne</Link>, <Link href="/perfume-gift-sets" className="underline decoration-stone-300 underline-offset-4 hover:text-primary">gift sets</Link>, and <Link href="/lattafa-arabic-perfume" className="underline decoration-stone-300 underline-offset-4 hover:text-primary">Lattafa &amp; Arabic perfumes</Link> with personal service from a family-owned shop in Ridgewood, Queens.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-13 rounded-full px-7 text-sm font-bold shadow-lg shadow-primary/15">
              <a href={siteConfig.phoneHref}>
                <Phone />
                Call {siteConfig.phoneDisplay}
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-13 rounded-full border-stone-300 bg-white/70 px-7 text-sm font-bold">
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
            className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-stone-600 underline decoration-stone-300 underline-offset-4 transition-colors hover:text-primary"
          >
            <MapPin className="size-4" />
            Get directions to our Ridgewood store
            <ArrowRight className="size-4" />
          </a>

          <div className="mt-10 grid max-w-2xl gap-4 border-t border-stone-300/80 pt-7 sm:grid-cols-3">
            {[
              ["100% authentic", "Original fragrances"],
              ["Family owned", "Serving since 2005"],
              ["Personal service", "We help you choose"],
            ].map(([title, detail]) => (
              <div key={title} className="flex items-start gap-3">
                <BadgeCheck className="mt-0.5 size-5 shrink-0 text-primary" />
                <div>
                  <p className="text-sm font-bold text-stone-900">{title}</p>
                  <p className="mt-0.5 text-xs text-stone-500">{detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[560px] pb-10 lg:ml-auto">
          <div className="relative ml-auto aspect-[4/5] w-[88%] overflow-hidden rounded-[2rem] border-[10px] border-white shadow-2xl shadow-stone-900/20">
            <Image
              src="/images/storefront.jpg"
              alt="The Joy Perfumes storefront at 18-12 Weirfield Street in Ridgewood, Queens"
              fill
              priority
              sizes="(max-width: 1024px) 80vw, 42vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
          </div>

          <div className="absolute bottom-0 left-0 max-w-[340px] rounded-2xl border border-stone-200 bg-white p-5 shadow-xl sm:p-6">
            <div className="flex gap-1 text-[#c18a2f]" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} className="size-4 fill-current" />
              ))}
            </div>
            <blockquote className="mt-3 font-serif text-xl font-semibold leading-snug text-stone-900">
              “Excellent selection, authentic fragrances, and prices you cannot beat.”
            </blockquote>
            <p className="mt-3 text-xs font-bold uppercase tracking-[0.16em] text-stone-500">
              Carlos R. · Google review
            </p>
          </div>

          <div className="absolute right-0 top-8 rounded-l-2xl rounded-tr-2xl bg-primary px-5 py-4 text-primary-foreground shadow-lg">
            <p className="font-serif text-3xl font-bold leading-none">225+</p>
            <div className="mt-1 text-white">
              <GoogleReviewsMark />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
