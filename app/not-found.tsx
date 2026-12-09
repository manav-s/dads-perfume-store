import type { Metadata } from "next"
import Link from "next/link"
import { navLinks } from "@/lib/site"

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <section className="bg-[#f4eee4] py-28">
      <div className="mx-auto max-w-2xl px-4 text-center">
        <h1 className="font-serif text-5xl font-semibold text-stone-950">We couldn&apos;t find that page</h1>
        <p className="mt-5 leading-7 text-stone-600">Try one of these instead:</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/" className="rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground">Home</Link>
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="rounded-full border border-stone-300 bg-white px-5 py-2.5 text-sm font-bold text-stone-800 hover:text-primary">
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
