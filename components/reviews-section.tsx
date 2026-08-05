import { ArrowUpRight, Quote, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { GoogleReviewsMark } from "@/components/google-reviews-mark"
import { siteConfig } from "@/lib/site"

const reviews = [
  {
    author: "Idamis B.",
    text: "I used to shop here as a teen, and returning brought back so many memories. The service was patient, kind, and incredibly reasonable.",
  },
  {
    author: "Carlos R.",
    text: "Excellent selection of men's colognes. The staff is friendly and knowledgeable, the fragrances are authentic, and the prices are much better than department stores.",
  },
  {
    author: "Kenon B.",
    text: "So many options at reasonable prices. I received such kind and knowledgeable help that I purchased two colognes. Highly recommend.",
  },
]

export function ReviewsSection() {
  return (
    <section id="reviews" className="bg-[#f4eee4] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">Loved by our neighbors</p>
          <h2 className="mt-4 font-serif text-5xl font-semibold leading-none tracking-tight text-stone-950 sm:text-6xl">
            Come for the selection. Return for the service.
          </h2>
          <div className="mt-6 inline-flex rounded-full border border-stone-200 bg-white px-4 py-2 text-stone-700 shadow-sm">
            <GoogleReviewsMark />
          </div>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {reviews.map((review) => (
            <article key={review.author} className="flex min-h-80 flex-col rounded-2xl border border-stone-200 bg-white p-7 shadow-sm sm:p-8">
              <div className="flex items-center justify-between">
                <div className="flex gap-1 text-[#c18a2f]" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="size-4 fill-current" />
                  ))}
                </div>
                <Quote className="size-8 text-primary/15" />
              </div>
              <blockquote className="mt-8 flex-1 font-serif text-2xl font-semibold leading-snug text-stone-900">
                “{review.text}”
              </blockquote>
              <p className="mt-8 border-t border-stone-100 pt-5 text-xs font-bold uppercase tracking-[0.16em] text-stone-500">
                {review.author} · Google review
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button asChild variant="outline" size="lg" className="h-12 rounded-full border-stone-300 bg-transparent px-7 font-bold">
            <a href={siteConfig.reviewsUrl} target="_blank" rel="noreferrer">
              Read more Google reviews
              <ArrowUpRight />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
