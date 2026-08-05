export const siteConfig = {
  name: "Joy Perfumes",
  url: "https://www.thejoyperfumes.com",
  description:
    "Shop authentic designer perfumes and colognes at exceptional prices from a family-owned fragrance store in Ridgewood, Queens.",
  phoneDisplay: "(718) 497-0077",
  phoneHref: "tel:+17184970077",
  textDisplay: "(347) 552-7770",
  textHref: "sms:+13475527770",
  address: {
    street: "1812 Weirfield Street",
    locality: "Ridgewood",
    region: "NY",
    postalCode: "11385",
    country: "US",
  },
  geo: {
    latitude: 40.6994313,
    longitude: -73.9035113,
  },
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
    "https://www.google.com/maps/search/?api=1&query=Joy+Perfumes+1812+Weirfield+Street+Ridgewood+NY+11385",
  reviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=Joy+Perfumes+1812+Weirfield+Street+Ridgewood+NY+11385",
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
