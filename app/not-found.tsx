import type { Metadata } from "next"
import Link from "next/link"
import { navLinks } from "@/lib/site"

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-28 text-center">
      <h1 className="font-serif text-5xl text-paper">We couldn&apos;t find that page</h1>
      <p className="mt-5 text-mute">Try one of these instead:</p>
      <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-xs uppercase tracking-[0.16em]">
        <Link href="/" className="text-gold hover:text-paper">Home</Link>
        {navLinks.map((link) => (
          <Link key={link.href} href={link.href} className="text-gold hover:text-paper">{link.label}</Link>
        ))}
      </div>
    </section>
  )
}
