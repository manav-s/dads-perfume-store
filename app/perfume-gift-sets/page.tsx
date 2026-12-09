import type { Metadata } from "next"
import { CategoryPage } from "@/components/category-page"
import { getCategory } from "@/lib/categories"

const category = getCategory("perfume-gift-sets")

export const metadata: Metadata = {
  title: category.metaTitle,
  description: category.metaDescription,
  alternates: { canonical: "/perfume-gift-sets" },
  openGraph: {
    type: "website",
    url: "/perfume-gift-sets",
    title: `${category.metaTitle} | Joy Perfumes`,
    description: category.metaDescription,
    images: [{ url: category.image.src, alt: category.image.alt }],
  },
}

export default function Page() {
  return <CategoryPage category={category} />
}
