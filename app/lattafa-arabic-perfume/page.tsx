import type { Metadata } from "next"
import { CategoryPage } from "@/components/category-page"
import { getCategory } from "@/lib/categories"

const category = getCategory("lattafa-arabic-perfume")

export const metadata: Metadata = {
  title: category.metaTitle,
  description: category.metaDescription,
  alternates: { canonical: "/lattafa-arabic-perfume" },
  openGraph: {
    type: "website",
    url: "/lattafa-arabic-perfume",
    title: `${category.metaTitle} | Joy Perfumes`,
    description: category.metaDescription,
    images: [{ url: category.image.src, alt: category.image.alt }],
  },
}

export default function Page() {
  return <CategoryPage category={category} />
}
