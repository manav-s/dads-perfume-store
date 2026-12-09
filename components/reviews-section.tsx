import { ReviewsCarousel } from "@/components/reviews-carousel"
import { reviews, siteConfig } from "@/lib/site"

export function ReviewsSection() {
  return (
    <section id="reviews" className="border-t border-line bg-night-2 py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 md:px-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <div>
          <p className="tracking-[0.3em] text-gold">★★★★★</p>
          <p className="mt-3 font-serif text-[96px] leading-none text-paper">{siteConfig.googleRating}</p>
          <p className="mt-4 text-mute">{siteConfig.googleReviewCount} reviews on Google</p>
          <a
            href={siteConfig.reviewsUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-block border-b border-gold pb-0.5 text-xs uppercase tracking-[0.16em] text-gold hover:text-paper"
          >
            Read them on Google
          </a>
        </div>
        <ReviewsCarousel reviews={[...reviews]} />
      </div>
    </section>
  )
}
