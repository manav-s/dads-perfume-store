export type Category = {
  slug: string
  label: string
  summary: string
  metaTitle: string
  metaDescription: string
  h1: string
  intro: string
  image: { src: string; alt: string; caption: string }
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
    summary: "Armani, YSL, Versace, Dior, Valentino and more.",
    metaTitle: "Men's Cologne Store in Ridgewood, Queens",
    metaDescription:
      "Authentic men's cologne from Armani, YSL, Versace, Dior and more at Joy Perfumes in Ridgewood, Queens. Below department store prices. Open 7 days.",
    h1: "Men's cologne in Ridgewood, Queens",
    intro:
      "Authentic designer cologne at prices below Macy's and Nordstrom. We've been selling cologne on Weirfield Street since 2005.",
    image: {
      src: "/images/gallery1.jpg",
      alt: "Yves Saint Laurent Y, YSL MYSLF, Valentino Uomo and Armani Stronger With You colognes at Joy Perfumes in Ridgewood, Queens",
      caption: "YSL Y, MYSLF, Valentino and Armani in the store",
    },
    sections: [
      {
        heading: "Brands",
        body: "Giorgio Armani, Yves Saint Laurent, Valentino, Versace, Dior, Prada, Dolce & Gabbana, Givenchy, Paco Rabanne, Ralph Lauren, Calvin Klein and others. Every bottle is authentic.",
      },
      {
        heading: "Not sure what to get?",
        body: "Tell us what you wear now, or what you liked on someone else, and we'll show you a few to smell.",
      },
      {
        heading: "Looking for one in particular?",
        body: "Call or text us the name. If it's not on the shelf, we can usually order it.",
      },
    ],
    brands: ["armani", "ysl", "valentino", "versace", "dior", "prada", "dolce-gabbana", "givenchy", "paco-rabanne", "ralph-lauren", "calvin-klein"],
    review: {
      author: "Carlos R.",
      text: "Excellent selection of men's colognes. The staff is friendly and knowledgeable, the fragrances are authentic, and the prices are much better than department stores.",
    },
    faqs: [
      {
        question: "Is the cologne authentic?",
        answer: "Yes. Every cologne we sell is original designer fragrance. We've only sold genuine products since we opened in 2005.",
      },
      {
        question: "Is it cheaper than department stores?",
        answer: "Customers regularly tell us our prices beat Macy's, Nordstrom and Bloomingdale's. Call or text for a price on a specific cologne.",
      },
      {
        question: "Can you get a cologne you don't have?",
        answer: "Usually, yes. Call or text us the name and we'll try to order it for you.",
      },
    ],
    related: ["womens-perfume", "perfume-gift-sets", "lattafa-arabic-perfume"],
  },
  {
    slug: "womens-perfume",
    label: "Women's Perfume",
    summary: "Dior, Lancôme, Gucci, Prada, YSL and more.",
    metaTitle: "Women's Perfume Store in Ridgewood, Queens",
    metaDescription:
      "Authentic women's perfume from Dior, Lancôme, Gucci, Prada, YSL and more at Joy Perfumes in Ridgewood, Queens. Family owned since 2005. Open 7 days.",
    h1: "Women's perfume in Ridgewood, Queens",
    intro:
      "Authentic designer perfume at prices below the department store, from a family-owned shop on Weirfield Street that's been here since 2005.",
    image: {
      src: "/images/storefront.jpg",
      alt: "Joy Perfumes & Style storefront on Weirfield Street in Ridgewood, Queens, with windows full of designer perfumes",
      caption: "The store at 18-12 Weirfield St",
    },
    sections: [
      {
        heading: "Brands",
        body: "Dior, Lancôme, Gucci, Prada, Yves Saint Laurent, Valentino, Versace, Dolce & Gabbana, Givenchy, Marc Jacobs, Coach, Ralph Lauren and others. Every bottle is authentic.",
      },
      {
        heading: "Buying for someone else?",
        body: "Tell us what she wears now or what kind of scents she likes, and we'll suggest a few.",
      },
      {
        heading: "Can't find your perfume?",
        body: "Call or text us the name. If we don't have it, we can usually order it.",
      },
    ],
    brands: ["dior", "lancome", "gucci", "prada", "ysl", "valentino", "versace", "dolce-gabbana", "givenchy", "marc-jacobs", "coach", "ralph-lauren"],
    review: {
      author: "Idamis B.",
      text: "I used to shop here as a teen, and returning brought back so many memories. The service was patient, kind, and incredibly reasonable.",
    },
    faqs: [
      {
        question: "Are your perfumes authentic?",
        answer: "Yes. Every perfume we carry is original designer fragrance. We've only sold genuine products since we opened in 2005.",
      },
      {
        question: "Can you help me pick a perfume as a gift?",
        answer: "Yes. Tell us who it's for and what they like, and we'll show you a few options in the store.",
      },
      {
        question: "Can I check if you have a perfume before I come in?",
        answer: "Yes. Call (718) 497-0077 or text (347) 552-7770 with the name and we'll let you know.",
      },
    ],
    related: ["mens-cologne", "perfume-gift-sets", "lattafa-arabic-perfume"],
  },
  {
    slug: "perfume-gift-sets",
    label: "Gift Sets",
    summary: "Designer and Lattafa sets for him and her.",
    metaTitle: "Perfume & Cologne Gift Sets in Ridgewood, Queens",
    metaDescription:
      "Holiday perfume and cologne gift sets in Ridgewood, Queens. Authentic designer and Lattafa gift boxes below department store prices. Open 7 days.",
    h1: "Perfume and cologne gift sets in Queens",
    intro:
      "Designer and Lattafa gift sets for men and women, at prices below the department store. Tell us who it's for and your budget, and we'll help you pick.",
    image: {
      src: "/images/gallery2.jpg",
      alt: "Lattafa Yara, Fakhar and Hayaati Gold Elixir perfume boxes on the counter at Joy Perfumes in Ridgewood, Queens",
      caption: "Lattafa boxes on the counter",
    },
    sections: [
      {
        heading: "For him and for her",
        body: "Designer cologne and perfume sets, plus Lattafa gift boxes. Everything is authentic.",
      },
      {
        heading: "Before the holidays",
        body: "Christmas, Valentine's Day, Mother's Day and Father's Day are our busiest weeks and sets sell out. Call or text to check what's in stock.",
      },
      {
        heading: "Not sure what they like?",
        body: "Tell us a bit about the person and what they wear now. We'll suggest a few in your budget.",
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
        answer: "Yes. We carry designer and Lattafa gift sets for men and women. What's in stock changes, especially around the holidays, so call or text to check.",
      },
      {
        question: "What's a good gift if I don't know what they like?",
        answer: "Come in and tell us about the person: their age, their style, anything they wear now. We'll suggest a few safe picks in your budget.",
      },
      {
        question: "Are you open on weekends?",
        answer: "Yes, seven days a week: Monday to Saturday 10:30 AM to 8 PM, Sunday 11 AM to 6:30 PM. Call ahead on holidays to confirm.",
      },
    ],
    related: ["mens-cologne", "womens-perfume", "lattafa-arabic-perfume"],
  },
  {
    slug: "lattafa-arabic-perfume",
    label: "Lattafa & Arabic Perfume",
    summary: "Yara, Fakhar, Hayaati and other oud scents.",
    metaTitle: "Lattafa & Arabic Oud Perfume in Ridgewood, Queens",
    metaDescription:
      "Authentic Lattafa and Arabic oud perfumes at Joy Perfumes in Ridgewood, Queens. Rich amber, oud and vanilla scents and gift boxes. Text to check stock.",
    h1: "Lattafa and Arabic perfume in Ridgewood, Queens",
    intro:
      "We carry authentic Lattafa and other Arabic perfumes next to our designer fragrances. Stock changes often, so text us the name before you come in.",
    image: {
      src: "/images/gallery2.jpg",
      alt: "Lattafa Yara, Fakhar and Hayaati Gold Elixir Arabic perfumes at Joy Perfumes in Ridgewood, Queens",
      caption: "Lattafa Yara, Fakhar and Hayaati in the store",
    },
    sections: [
      {
        heading: "What they smell like",
        body: "Arabic perfumes lean warm and rich, with notes like oud, amber, saffron and vanilla, and they tend to last a long time on skin.",
      },
      {
        heading: "Lattafa",
        body: "Yara, Fakhar and Hayaati are some of the Lattafa bottles we've had on the counter. Ask what's in today.",
      },
      {
        heading: "Checking stock",
        body: "Popular Lattafa scents sell out fast. Text us the name and we'll tell you if it's on the shelf, or try to order it.",
      },
    ],
    brands: ["lattafa"],
    faqs: [
      {
        question: "Do you sell Lattafa perfume?",
        answer: "Yes. We carry authentic Lattafa perfumes such as Yara, Fakhar and Hayaati. Stock changes often, so text (347) 552-7770 to check before you visit.",
      },
      {
        question: "Is your Lattafa authentic?",
        answer: "Yes. Like everything we sell, our Lattafa and Arabic perfumes are original.",
      },
      {
        question: "What does oud smell like?",
        answer: "Woody, rich and a little smoky, often mixed with amber, rose or vanilla. Come in and smell a few if you've never tried it.",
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
