"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

export type Review = { author: string; text: string }

export function ReviewsCarousel({ reviews, interval = 6000 }: { reviews: Review[]; interval?: number }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  const goTo = useCallback(
    (next: number) => {
      const track = trackRef.current
      if (!track) return
      const i = (next + reviews.length) % reviews.length
      track.scrollTo({ left: i * track.clientWidth, behavior: "smooth" })
    },
    [reviews.length]
  )

  // Keep the dots in sync when the user swipes.
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const onScroll = () => setIndex(Math.round(track.scrollLeft / track.clientWidth))
    track.addEventListener("scroll", onScroll, { passive: true })
    return () => track.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (paused || reduceMotion || reviews.length < 2) return
    const id = window.setInterval(() => goTo(index + 1), interval)
    return () => window.clearInterval(id)
  }, [paused, index, interval, goTo, reviews.length])

  return (
    <div
      className="min-w-0"
      role="region"
      aria-roledescription="carousel"
      aria-label="Customer reviews"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {reviews.map((review, i) => (
          <figure
            key={review.author}
            className="w-full shrink-0 snap-start overflow-hidden pl-2 pr-4"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${reviews.length}`}
          >
            <blockquote className="font-serif text-[26px] italic leading-[1.35] text-paper sm:text-4xl">
              “{review.text}”
            </blockquote>
            <figcaption className="mt-6 text-xs uppercase tracking-[0.2em] text-mute">{review.author} · Google review</figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-10 flex items-center gap-5">
        <button
          type="button"
          onClick={() => goTo(index - 1)}
          className="flex size-11 items-center justify-center border border-line text-paper transition-colors hover:border-gold hover:text-gold"
          aria-label="Previous review"
        >
          <ChevronLeft className="size-5" />
        </button>
        <button
          type="button"
          onClick={() => goTo(index + 1)}
          className="flex size-11 items-center justify-center border border-line text-paper transition-colors hover:border-gold hover:text-gold"
          aria-label="Next review"
        >
          <ChevronRight className="size-5" />
        </button>
        <div className="ml-2 flex gap-2">
          {reviews.map((review, i) => (
            <button
              key={review.author}
              type="button"
              onClick={() => goTo(i)}
              className={`h-[3px] transition-all ${i === index ? "w-8 bg-gold" : "w-4 bg-line hover:bg-mute"}`}
              aria-label={`Show review ${i + 1}`}
              aria-current={i === index}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
