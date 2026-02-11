import Link from "next/link"
import { Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2 group">
          <span className="text-2xl font-bold tracking-tight text-slate-900 group-hover:text-primary transition-colors">
            Joy Perfumes
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="#about" className="text-slate-600 hover:text-primary transition-colors hover:underline underline-offset-4">About</Link>
          <Link href="#reviews" className="text-slate-600 hover:text-primary transition-colors hover:underline underline-offset-4">Testimonials</Link>
          <Link href="#contact" className="text-slate-600 hover:text-primary transition-colors hover:underline underline-offset-4">Contact</Link>
        </nav>

        <Button asChild className="rounded-full font-semibold px-6 shadow-md hover:shadow-lg transition-all">
          <Link href="tel:+17184970077" className="flex items-center gap-2">
            <Phone className="h-4 w-4 fill-current" />
            <span className="hidden sm:inline">Call Now</span>
          </Link>
        </Button>
      </div>
    </header>
  )
}
