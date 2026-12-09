import type { Metadata } from "next"
import Link from "next/link"
import { navLinks } from "@/lib/site"

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-2xl px-4 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-stone-950">We couldn&apos;t find that page</h1>
        <p className="mt-5 leading-7 text-stone-600">Try one of these instead:</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/" className="rounded-md bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground">Home</Link>
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="rounded-md border border-stone-300 bg-white px-5 py-2.5 text-sm font-bold text-stone-800 hover:text-primary">
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
