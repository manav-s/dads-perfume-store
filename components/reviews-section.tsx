import { Star } from "lucide-react"
import { siteConfig } from "@/lib/site"

const reviews = [
  {
    author: "Carlos R.",
    text: "Excellent selection of men's colognes. The staff is friendly and knowledgeable, the fragrances are authentic, and the prices are much better than department stores.",
  },
  {
    author: "Kenon B.",
    text: "So many options at reasonable prices. I received such kind and knowledgeable help that I purchased two colognes. Highly recommend.",
  },
  {
    author: "Idamis B.",
    text: "I used to shop here as a teen, and returning brought back so many memories. The service was patient, kind, and incredibly reasonable.",
  },
]

export function ReviewsSection() {
  return (
    <section id="reviews" className="border-b border-stone-200 bg-stone-50 py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-stone-950 sm:text-4xl">
              {siteConfig.googleRating} stars on Google
            </h2>
            <p className="mt-2 text-stone-600">From {siteConfig.googleReviewCount} reviews</p>
          </div>
          <a href={siteConfig.reviewsUrl} target="_blank" rel="noreferrer" className="text-sm font-semibold text-primary hover:underline">
            Read the reviews on Google →
          </a>
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {reviews.map((review) => (
            <figure key={review.author} className="border-t-2 border-stone-900 pt-4">
              <div className="flex text-amber-500" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-3.5 fill-current" />
                ))}
              </div>
              <blockquote className="mt-3 leading-7 text-stone-800">“{review.text}”</blockquote>
              <figcaption className="mt-3 text-sm font-semibold text-stone-950">{review.author}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
