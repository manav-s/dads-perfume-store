export const siteConfig = {
  name: "Joy Perfumes",
  url: "https://thejoyperfumes.com",
  description:
    "Shop authentic designer perfumes and colognes at exceptional prices from a family-owned fragrance store in Ridgewood, Queens.",
  phoneDisplay: "(718) 497-0077",
  phoneHref: "tel:+17184970077",
  textDisplay: "(347) 552-7770",
  textHref: "sms:+13475527770",
  address: {
    street: "18-12 Weirfield Street",
    locality: "Ridgewood",
    region: "NY",
    postalCode: "11385",
    country: "US",
  },
  geo: {
    latitude: 40.6994313,
    longitude: -73.9035113,
  },
  foundingYear: "2005",
  lastUpdated: "2026-12-09",
  googleRating: "4.9",
  googleReviewCount: 232,
  crossStreet: "at Myrtle Ave",
  priceRange: "$$",
  paymentAccepted: ["Cash", "Credit Card", "Debit Card"],
  neighborhoods: [
    "Ridgewood",
    "Bushwick",
    "Glendale",
    "Maspeth",
    "Middle Village",
    "Bedford-Stuyvesant",
  ],
  directionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Joy+Perfumes+18-12+Weirfield+St+Ridgewood+NY+11385",
  reviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=Joy+Perfumes+18-12+Weirfield+St+Ridgewood+NY+11385",
  social: {
    facebook: "https://www.facebook.com/joyperfumes",
    instagram: "https://instagram.com/joyperfumes",
  },
} as const

export const storeHours = [
  { day: "Monday", shortDay: "Mon", time: "10:30 AM – 8:00 PM" },
  { day: "Tuesday", shortDay: "Tue", time: "10:30 AM – 8:00 PM" },
  { day: "Wednesday", shortDay: "Wed", time: "10:30 AM – 8:00 PM" },
  { day: "Thursday", shortDay: "Thu", time: "10:30 AM – 8:00 PM" },
  { day: "Friday", shortDay: "Fri", time: "10:30 AM – 8:00 PM" },
  { day: "Saturday", shortDay: "Sat", time: "10:30 AM – 8:00 PM" },
  { day: "Sunday", shortDay: "Sun", time: "11:00 AM – 6:30 PM" },
] as const

export const brands = [
  { name: "Giorgio Armani", slug: "armani", note: "Italian designer fragrances for men and women." },
  { name: "Dior", slug: "dior", note: "Classic French perfumes and colognes." },
  { name: "Gucci", slug: "gucci", note: "Modern Italian fragrances for him and her." },
  { name: "Versace", slug: "versace", note: "Bold, fresh scents that are easy to wear every day." },
  { name: "Yves Saint Laurent", slug: "ysl", note: "YSL fragrances for men and women." },
  { name: "Prada", slug: "prada", note: "Clean, polished Italian fragrances." },
  { name: "Valentino", slug: "valentino", note: "Rich, elegant scents from the Roman fashion house." },
  { name: "Dolce & Gabbana", slug: "dolce-gabbana", note: "Mediterranean-inspired perfumes and colognes." },
  { name: "Givenchy", slug: "givenchy", note: "French fragrances for every occasion." },
  { name: "Lancôme", slug: "lancome", note: "Beloved French perfumes for women." },
  { name: "Paco Rabanne", slug: "paco-rabanne", note: "Popular designer fragrances for men and women." },
  { name: "Ralph Lauren", slug: "ralph-lauren", note: "American classics for men and women." },
  { name: "Calvin Klein", slug: "calvin-klein", note: "Fresh, affordable everyday scents." },
  { name: "Marc Jacobs", slug: "marc-jacobs", note: "Playful, feminine perfumes." },
  { name: "Coach", slug: "coach", note: "Easygoing fragrances that make great gifts." },
  { name: "Lattafa", slug: "lattafa", note: "Arabic perfumes with rich oud, amber and vanilla notes." },
] as const

export const navLinks = [
  { href: "/mens-cologne", label: "Men's Cologne" },
  { href: "/womens-perfume", label: "Women's Perfume" },
  { href: "/perfume-gift-sets", label: "Gift Sets" },
  { href: "/lattafa-arabic-perfume", label: "Lattafa & Oud" },
  { href: "/brands", label: "Brands" },
] as const

// Real Google reviews of the store. Add more here and they show up in the homepage carousel.
export const reviews = [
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
] as const
