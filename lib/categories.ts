export type Category = {
  slug: string
  label: string
  metaTitle: string
  metaDescription: string
  eyebrow: string
  h1: string
  intro: string[]
  image: { src: string; alt: string }
  sections: { heading: string; body: string }[]
  brands: string[]
  review?: { author: string; text: string }
  faqs: { question: string; answer: string }[]
  related: string[]
}

export const categories: Category[] = [
  {
    slug: "mens-cologne",
    label: "Men's Cologne",
    metaTitle: "Men's Cologne Store in Ridgewood, Queens",
    metaDescription:
      "Authentic men's cologne from Armani, YSL, Versace, Dior and more at Joy Perfumes in Ridgewood, Queens. Below department store prices. Open 7 days.",
    eyebrow: "Men's fragrances · Ridgewood, Queens",
    h1: "Men's cologne in Ridgewood, Queens",
    intro: [
      "Joy Perfumes has been Ridgewood's neighborhood cologne shop since 2005. Every bottle is 100% original, and our prices regularly beat department stores like Macy's and Nordstrom.",
      "Come in, tell us what you like, and we will help you find a scent you will actually wear: for work, for nights out, or every day.",
    ],
    image: {
      src: "/images/gallery1.jpg",
      alt: "Yves Saint Laurent Y, YSL MYSLF, Valentino Uomo and Armani Stronger With You colognes at Joy Perfumes in Ridgewood, Queens",
    },
    sections: [
      {
        heading: "Designer colognes for less",
        body: "Our shelves carry men's fragrances from Giorgio Armani, Yves Saint Laurent, Valentino, Versace, Dior, Prada, Dolce & Gabbana, Givenchy, Paco Rabanne, Ralph Lauren and Calvin Klein, all authentic and priced below department stores.",
      },
      {
        heading: "Help choosing a cologne",
        body: "Not sure where to start? Tell us what you wear now or what you liked on someone else, and we will pull a few options for you to compare side by side.",
      },
      {
        heading: "Special orders",
        body: "Looking for a specific cologne? Call or text us the name. If it is not on the shelf, we will do our best to order it for you.",
      },
    ],
    brands: ["armani", "ysl", "valentino", "versace", "dior", "prada", "dolce-gabbana", "givenchy", "paco-rabanne", "ralph-lauren", "calvin-klein"],
    review: {
      author: "Carlos R.",
      text: "Excellent selection of men's colognes. The staff is friendly and knowledgeable, the fragrances are authentic, and the prices are much better than department stores.",
    },
    faqs: [
      {
        question: "Is the cologne at Joy Perfumes authentic?",
        answer: "Yes. Every cologne we sell is 100% original designer fragrance. We have built our reputation in Ridgewood since 2005 on selling only genuine products.",
      },
      {
        question: "Is your cologne cheaper than department stores?",
        answer: "Our customers regularly tell us our prices beat department stores such as Macy's, Nordstrom and Bloomingdale's. Call or text us for a price on a specific cologne.",
      },
      {
        question: "Can you get a cologne you don't have in stock?",
        answer: "Usually, yes. Call or text us the name and we will do our best to order it for you.",
      },
    ],
    related: ["womens-perfume", "perfume-gift-sets", "lattafa-arabic-perfume"],
  },
  {
    slug: "womens-perfume",
    label: "Women's Perfume",
    metaTitle: "Women's Perfume Store in Ridgewood, Queens",
    metaDescription:
      "Authentic women's perfume from Dior, Lancôme, Gucci, Prada, YSL and more at Joy Perfumes in Ridgewood, Queens. Family owned since 2005. Open 7 days.",
    eyebrow: "Women's fragrances · Ridgewood, Queens",
    h1: "Women's perfume in Ridgewood, Queens",
    intro: [
      "Find your signature scent at Joy Perfumes, a family-owned perfume store in Ridgewood since 2005. We carry authentic designer perfumes at prices well below the department store.",
      "Whether you love something light and fresh or warm and rich, we will help you compare a few favorites in person.",
    ],
    image: {
      src: "/images/storefront.jpg",
      alt: "Joy Perfumes & Style storefront on Weirfield Street in Ridgewood, Queens, with windows full of designer perfumes",
    },
    sections: [
      {
        heading: "Designer perfumes, real prices",
        body: "Shop women's fragrances from Dior, Lancôme, Gucci, Prada, Yves Saint Laurent, Valentino, Versace, Dolce & Gabbana, Givenchy, Marc Jacobs, Coach, Ralph Lauren and more. Every bottle is 100% original.",
      },
      {
        heading: "Shopping for someone else?",
        body: "Tell us a little about her, the perfume she wears now or the kind of scents she likes, and we will suggest a few gifts she will love.",
      },
      {
        heading: "Can't find your perfume?",
        body: "If your favorite perfume is hard to find, call or text us. If it is not on our shelves, we will do our best to order it for you.",
      },
    ],
    brands: ["dior", "lancome", "gucci", "prada", "ysl", "valentino", "versace", "dolce-gabbana", "givenchy", "marc-jacobs", "coach", "ralph-lauren"],
    review: {
      author: "Idamis B.",
      text: "I used to shop here as a teen, and returning brought back so many memories. The service was patient, kind, and incredibly reasonable.",
    },
    faqs: [
      {
        question: "Are your women's perfumes authentic?",
        answer: "Yes. Every perfume we carry is 100% original designer fragrance. We have only sold genuine products since opening in Ridgewood in 2005.",
      },
      {
        question: "Can you help me pick a perfume as a gift?",
        answer: "Absolutely. Tell us who you are shopping for and what scents they enjoy, and we will walk you through a few options in the store.",
      },
      {
        question: "Can I check if you have a perfume before I come in?",
        answer: "Yes. Call (718) 497-0077 or text (347) 552-7770 with the name of the perfume and we will let you know.",
      },
    ],
    related: ["mens-cologne", "perfume-gift-sets", "lattafa-arabic-perfume"],
  },
  {
    slug: "perfume-gift-sets",
    label: "Gift Sets",
    metaTitle: "Perfume & Cologne Gift Sets in Ridgewood, Queens",
    metaDescription:
      "Holiday perfume and cologne gift sets in Ridgewood, Queens. Authentic designer and Lattafa gift boxes below department store prices. Open 7 days.",
    eyebrow: "Gifts · Ridgewood, Queens",
    h1: "Perfume & cologne gift sets in Queens",
    intro: [
      "A great fragrance is one of the easiest gifts to get right, especially with a little help. Joy Perfumes carries authentic designer and Lattafa gift sets for him and for her, at prices below the department store.",
      "Tell us who you are shopping for and your budget, and we will help you pick something they will actually wear.",
    ],
    image: {
      src: "/images/gallery2.jpg",
      alt: "Lattafa Yara, Fakhar and Hayaati Gold Elixir perfume boxes on the counter at Joy Perfumes in Ridgewood, Queens",
    },
    sections: [
      {
        heading: "Gift sets for him and her",
        body: "Choose from designer men's cologne and women's perfume gift sets, plus Lattafa gift boxes with rich oud and amber scents. Every set is 100% authentic.",
      },
      {
        heading: "Christmas and holiday gifts",
        body: "The weeks before Christmas, Valentine's Day, Mother's Day and Father's Day are our busiest. Gift sets sell out, so call or text us to check what is in stock before you come in.",
      },
      {
        heading: "Personal help, every time",
        body: "Not sure what they like? Tell us about the person and what they wear now. We will suggest a few options in your budget so you leave with the right gift.",
      },
    ],
    brands: ["armani", "dior", "gucci", "versace", "ysl", "lancome", "paco-rabanne", "coach", "lattafa"],
    review: {
      author: "Kenon B.",
      text: "So many options at reasonable prices. I received such kind and knowledgeable help that I purchased two colognes. Highly recommend.",
    },
    faqs: [
      {
        question: "Do you sell perfume gift sets?",
        answer: "Yes. We carry designer and Lattafa gift sets for men and women. Selection changes, especially around the holidays, so call or text to check what is in stock.",
      },
      {
        question: "What is a good perfume gift if I don't know what they like?",
        answer: "Stop by and tell us about the person: their age, style, and anything they wear now. We will suggest a few crowd-pleasing options in your budget.",
      },
      {
        question: "Are you open on weekends during the holidays?",
        answer: "We are open seven days a week: Monday through Saturday from 10:30 AM to 8:00 PM and Sunday from 11:00 AM to 6:30 PM. Call ahead on holidays to confirm hours.",
      },
    ],
    related: ["mens-cologne", "womens-perfume", "lattafa-arabic-perfume"],
  },
  {
    slug: "lattafa-arabic-perfume",
    label: "Lattafa & Arabic Perfume",
    metaTitle: "Lattafa & Arabic Oud Perfume in Ridgewood, Queens",
    metaDescription:
      "Authentic Lattafa and Arabic oud perfumes at Joy Perfumes in Ridgewood, Queens. Rich amber, oud and vanilla scents and gift boxes. Text to check stock.",
    eyebrow: "Arabic fragrances · Ridgewood, Queens",
    h1: "Lattafa & Arabic perfume in Ridgewood, Queens",
    intro: [
      "Love warm, long-lasting scents? Joy Perfumes carries authentic Lattafa perfumes and Arabic oud fragrances alongside our designer collection, right here in Ridgewood.",
      "These rich amber, oud and vanilla scents have become some of our customers' favorites, and they make great gifts.",
    ],
    image: {
      src: "/images/gallery2.jpg",
      alt: "Lattafa Yara, Fakhar and Hayaati Gold Elixir Arabic perfumes at Joy Perfumes in Ridgewood, Queens",
    },
    sections: [
      {
        heading: "Rich oud and amber scents",
        body: "Arabic perfumes are known for deep, warm notes like oud, amber, saffron and vanilla, and for lasting a long time on the skin. Come in and try a few side by side.",
      },
      {
        heading: "Lattafa gift boxes",
        body: "Lattafa gift boxes are a popular gift for both men and women. Ask us what is on the shelf now. Selection changes often.",
      },
      {
        heading: "Looking for a specific bottle?",
        body: "Popular Lattafa scents like Yara, Fakhar and Hayaati sell out quickly and stock changes often. Text us the name before you come in and we will tell you whether it is on the shelf, or try to order it for you.",
      },
    ],
    brands: ["lattafa"],
    faqs: [
      {
        question: "Do you sell Lattafa perfume?",
        answer: "Yes. We carry authentic Lattafa perfumes such as Yara, Fakhar and Hayaati. Stock changes often, so text (347) 552-7770 with the name of the scent to check before you visit.",
      },
      {
        question: "Are your Lattafa perfumes authentic?",
        answer: "Yes. Like everything we sell, our Lattafa and Arabic perfumes are 100% original.",
      },
      {
        question: "What does an oud perfume smell like?",
        answer: "Oud is a rich, woody, slightly smoky note, often paired with amber, rose or vanilla. If you have never tried it, stop by and we will let you compare a few.",
      },
    ],
    related: ["perfume-gift-sets", "mens-cologne", "womens-perfume"],
  },
]

export function getCategory(slug: string) {
  const category = categories.find((c) => c.slug === slug)
  if (!category) throw new Error(`Unknown category: ${slug}`)
  return category
}
