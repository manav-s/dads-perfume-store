import { Card, CardContent } from "@/components/ui/card"

export function GallerySection() {
  const images = [
    {
      src: "/images/gallery1.jpg",
      alt: "Joy Perfumes Interior Shelves",
      span: ""
    },
    {
      src: "/images/gallery2.jpg",
      alt: "Designer Fragrance Collection",
      span: ""
    },
    {
      src: "/images/gallery3.jpg",
      alt: "Perfume Display",
      span: "md:row-span-2"
    },
    {
      src: "/images/gallery4.jpg",
      alt: "Store Aisles",
      span: "md:col-span-2"
    },
     {
      src: "/images/gallery5.jpg",
      alt: "Wide Selection",
      span: ""
    },
    {
      src: "/images/gallery6.jpg",
      alt: "Fragrance Showcase",
      span: ""
    }
  ]

  return (
    <section id="gallery" className="w-full py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-16">
           <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm text-muted-foreground uppercase tracking-widest">
            Inside The Store
          </div>
          <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl">Curated Excellence</h2>
          <p className="max-w-[800px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Step into a world of diverse scents. From timeless classics to modern favorites, our shelves are stocked with 100% authentic fragrances.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          {images.map((img, i) => (
            <Card key={i} className={`overflow-hidden border-0 shadow-none rounded-2xl group ${img.span}`}>
              <CardContent className="p-0 h-full w-full relative">
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors z-10 duration-500" />
                <img
                  src={img.src}
                  alt={img.alt}
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
