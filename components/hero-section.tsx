"use client"

import Link from "next/link"
import Image from "next/image"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote, CheckCircle2 } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

export function HeroSection() {
  const reviews = [
    {
      text: "I recently returned to this perfume store—a place I used to shop at when I was a teen—and it brought back so many memories. What made it even more special was meeting Isha... She is a sweet soul—patient, kind, and incredibly reasonable.",
      author: "Idamis B",
      initials: "IB",
      rating: 5,
      headline: "Five stars all the way."
    },
    {
      text: "Excellent selection of men's colognes. Very friendly, helpful and knowledgeable staff. Prices are much better than going to Macy's, Nordstrom's, or Bloomingdale's. Fragrances are authentic.",
      author: "Carlos R",
      initials: "CR",
      rating: 5,
      headline: "Better prices than Macy's."
    },
    {
      text: "Just walked into this store on a whim. This store has soooo many options and are priced reasonably. Isha helped me out... She was so great that I purchased 2 colognes. HIGHLY RECOMMEND.",
      author: "Kenon B",
      initials: "KB",
      rating: 5,
      headline: "Highly Recommend!"
    }
  ]

  const [currentReview, setCurrentReview] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % reviews.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="relative w-full py-20 md:py-32 lg:py-40 bg-slate-50 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-[500px] h-[500px] rounded-full bg-amber-500/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-[500px] h-[500px] rounded-full bg-blue-500/5 blur-3xl" />

      <div className="container relative z-10 px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Content */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-8 animate-in slide-in-from-left-8 duration-700">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm font-medium text-slate-600 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Ridgewood's Trusted Fragrance Boutique
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl md:text-7xl">
              Authentic Scents. <br className="hidden lg:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-600">
                Unbeatable Prices.
              </span>
            </h1>

            <p className="mx-auto lg:mx-0 max-w-2xl text-lg text-slate-600 md:text-xl leading-relaxed">
              Skip the department store markup. Experience 19 years of family-owned service and a curated collection of 100% original designer fragrances.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Button asChild size="lg" className="h-14 px-8 text-base shadow-lg shadow-amber-500/20 bg-slate-900 hover:bg-slate-800 transition-all hover:-translate-y-0.5">
                <a href="#contact">Visit Store</a>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-14 px-8 text-base border-slate-300 hover:bg-white hover:text-amber-600 transition-all hover:-translate-y-0.5">
                <a href="tel:+17184970077">Call +1 718-497-0077</a>
              </Button>
            </div>

            <div className="pt-4 flex items-center gap-6 text-sm font-medium text-slate-500">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>100% Authentic</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Family Owned</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Best Prices</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual + Review Stack */}
          <div className="relative w-full mx-auto lg:ml-auto max-w-[600px] h-[500px] lg:h-[600px] flex items-center justify-center sm:block">
             
             {/* Storefront Image Base */}
             <div className="absolute top-0 right-0 lg:w-[90%] w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-white transform lg:rotate-3 rotate-1 transition-all duration-700 hover:rotate-0 z-0 bg-slate-200">
               <Image 
                  src="/images/storefront.jpg" 
                  alt="Joy Perfumes Storefront"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                  priority
               />
               <div className="absolute inset-0 bg-black/10" />
             </div>

             {/* Floating Review Card Overlay */}
             <div className="absolute bottom-4 left-4 lg:bottom-12 lg:left-0 z-10 w-[95%] sm:w-[420px] h-[280px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentReview}
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0"
                  >
                    <Card className="h-full bg-white/95 border-0 shadow-xl shadow-slate-900/10 backdrop-blur-md rounded-2xl ring-1 ring-slate-100 overflow-hidden flex flex-col">
                       {/* Simplified content for compactness */}
                       <CardContent className="p-6 flex-1 flex flex-col justify-between">
                         <div className="space-y-3">
                            <div className="flex justify-between items-start">
                              <div className="flex gap-1">
                                 {[...Array(reviews[currentReview].rating)].map((_, s) => (
                                    <Star key={s} className="w-5 h-5 fill-amber-400 text-amber-400" />
                                 ))}
                              </div>
                              <Quote className="w-8 h-8 text-slate-200 rotate-180" />
                            </div>
                            
                            <blockquote className="text-slate-700 leading-snug font-medium line-clamp-3">
                               "{reviews[currentReview].text}"
                            </blockquote>
                         </div>

                         <div className="pt-4 border-t border-slate-100 flex items-center gap-3 mt-4">
                             <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-sm font-bold text-slate-600">
                                {reviews[currentReview].initials}
                             </div>
                             <div>
                                <div className="font-bold text-sm text-slate-900">{reviews[currentReview].author}</div>
                                <div className="text-xs text-slate-400 flex items-center gap-1">
                                  <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                                  Verified
                                </div>
                             </div>
                         </div>
                       </CardContent>
                       
                       {/* Progress Bar Bottom */}
                        <div className="flex h-1.5 w-full bg-slate-100">
                          {reviews.map((_, idx) => (
                            <div 
                              key={idx}
                              className={`h-full flex-1 transition-all duration-500 ${idx === currentReview ? 'bg-amber-500' : 'bg-transparent'}`}
                            />
                          ))}
                        </div>
                    </Card>
                  </motion.div>
                </AnimatePresence>
             </div>
          </div>

        </div>
      </div>
    </section>
  )
}
