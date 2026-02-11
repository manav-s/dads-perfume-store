import { Star, Quote } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function ReviewsSection() {
  const reviews = [
    {
      author: "Idamis B",
      text: "I recently returned to this perfume store — a place I used to shop at when I was a teen — and it brought back so many memories. What made it even more special was meeting Isha, the owner's daughter. She is a sweet soul — patient, kind, and incredibly reasonable.",
      stars: 5,
      highlight: "Sweet soul, patient & kind"
    },
    {
      author: "Carlos R",
      text: "Excellent selection of men's colognes. Very friendly, helpful and knowledgeable staff. Prices are much better than going to Macy's, Nordstrom's, or Bloomingdale's. Fragrances are authentic and if they don't have it they will order it for you.",
      stars: 5,
      highlight: "Cannot beat the prices"
    },
    {
      author: "Kenon B",
      text: "Just walked into this store on a whim. This store has soooo many options and are priced reasonably. Isha helped me out. She was so kind and very knowledgeable of the colognes. She was so great that I purchased 2 colognes. HIGHLY RECOMMEND. Will be back!",
      stars: 5,
      highlight: "Highly Recommend"
    }
  ]

  return (
    <section id="reviews" className="w-full py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <div className="inline-block rounded-lg bg-orange-100 px-3 py-1 text-sm text-orange-700 font-medium">
             Community Loved
          </div>
          <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl">What Our Customers Say</h2>
          <p className="max-w-[700px] text-muted-foreground md:text-xl">
             We don't just sell perfumes; we build relationships. See why our neighbors have trusted us for 19 years.
          </p>
        </div>
        
        <div className="grid gap-8 md:grid-cols-3">
          {reviews.map((review, i) => (
            <Card key={i} className="bg-white border-0 shadow-xl shadow-slate-200/50 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 opacity-10">
                <Quote className="h-24 w-24 text-primary rotate-180" />
              </div>
              <CardContent className="p-8 flex flex-col gap-6 h-full">
                <div className="flex gap-1 text-orange-400">
                  {[...Array(review.stars)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                
                <div className="space-y-4 flex-1">
                  <h3 className="font-bold text-lg text-slate-900 border-l-4 border-primary pl-3">
                    {review.highlight}
                  </h3>
                  <p className="text-slate-600 leading-relaxed italic relative z-10">
                    "{review.text}"
                  </p>
                </div>
                
                <div className="pt-4 border-t flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-600">
                    {review.author.charAt(0)}
                  </div>
                  <div className="font-semibold text-slate-900">{review.author}</div>
                  <div className="ml-auto text-xs text-slate-400">Google Review</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <Button asChild variant="outline" size="lg" className="rounded-full px-8">
            <a
              href="https://www.google.com/maps/place/Joy+Perfumes/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Read all 225+ reviews on Google
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
