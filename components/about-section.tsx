export function AboutSection() {
  const brands = [
    "Giorgio Armani", "Gucci", "Dolce & Gabbana", "Versace", "Lancôme", "Dior",
    "Prada", "Valentino", "Calvin Klein", "Marc Jacobs", "Givenchy", "YSL",
    "Coach", "Paco Rabanne", "Ralph Lauren"
  ]

  return (
    <section id="about" className="w-full py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24 items-center">
          <div className="space-y-8 animate-in slide-in-from-left-8 duration-700 delay-200">
             <div className="space-y-4">
               <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-medium uppercase tracking-widest">
                Our Story
              </div>
              <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl text-slate-900">
                19 Years of Trusted Service
              </h2>
             </div>
            <p className="text-slate-600 md:text-xl leading-8">
              Welcome to Joy Perfumes in Ridgewood! For nearly two decades, we've delighted our community with exceptional savings on original designer fragrances.
            </p>
            <div className="relative pl-6 border-l-4 border-amber-400 italic text-slate-700 font-medium text-lg">
              "We take pride in offering only genuine scents at prices that bring joy to our customers."
            </div>
            <p className="text-slate-600 md:text-xl leading-8">
              Stop by our cozy corner boutique at 1812 Weirfield St, where you'll find irresistible deals on beloved brands. We gladly accept all major credit cards and cash.
            </p>
          </div>
          
          <div className="space-y-8 p-8 bg-slate-50 rounded-3xl border border-slate-100 shadow-xl">
            <div>
               <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                 <span className="w-10 h-1 bg-primary rounded-full"></span>
                 Designer Brands
               </h3>
               <div className="flex flex-wrap gap-2.5">
                {brands.map((brand) => (
                  <span
                    key={brand}
                    className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:scale-105 hover:border-primary/50 hover:text-primary cursor-default"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </div>
            
             <div className="rounded-xl bg-primary/5 p-6 border border-primary/10">
               <p className="text-primary font-medium flex items-start gap-3">
                 <span className="text-2xl mt-[-4px]">✨</span>
                 <span>If we don't have what you're looking for instore, we will personally order it for you. That's our promise.</span>
               </p>
             </div>
          </div>
        </div>
      </div>
    </section>
  )
}
