import Link from "next/link"
import { Facebook, Instagram, Phone, MapPin } from "lucide-react"
import { Separator } from "@/components/ui/separator"

export function SiteFooter() {
  return (
    <footer className="w-full bg-black text-white py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">Joy Perfumes</h3>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Authentic designer fragrances and exceptional service for the Ridgewood community since 2005.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Quick Links</h4>
            <nav className="flex flex-col gap-2 text-sm text-gray-400">
              <Link href="#about" className="hover:text-white transition-colors">About Us</Link>
              <Link href="#reviews" className="hover:text-white transition-colors">Customer Reviews</Link>
            </nav>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Contact</h4>
            <div className="flex flex-col gap-3 text-sm text-gray-400">
              <a href="tel:+17184970077" className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone className="h-4 w-4" />
                +1 718-497-0077
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                <span>1812 Weirfield Street<br/>Ridgewood, NY 11385</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Follow Us</h4>
            <div className="flex gap-4">
              <Link
                href="https://www.facebook.com/joyperfumes"
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              >
                <Facebook className="w-5 h-5" />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link
                href="https://instagram.com/joyperfumes"
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              >
                <Instagram className="w-5 h-5" />
                <span className="sr-only">Instagram</span>
              </Link>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-white/10" />
        
        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} Joy Perfumes. All rights reserved.</p>
          <div className="flex gap-4">
             <span>Family Owned & Operated</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
