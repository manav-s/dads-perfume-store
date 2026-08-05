import { MessageCircle, Phone } from "lucide-react"
import { siteConfig } from "@/lib/site"

export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-stone-200 bg-[#fbf8f2]/95 px-3 pb-[env(safe-area-inset-bottom)] pt-3 shadow-[0_-4px_20px_rgba(28,25,23,0.08)] backdrop-blur lg:hidden">
      <div className="flex gap-2.5 pb-3">
        <a
          href={siteConfig.phoneHref}
          className="flex flex-[1.4] items-center justify-center gap-2 rounded-full bg-primary px-4 py-3.5 text-sm font-bold text-primary-foreground shadow-sm transition-opacity active:opacity-90"
        >
          <Phone className="size-4" />
          Call the store
        </a>
        <a
          href={siteConfig.textHref}
          className="flex flex-1 items-center justify-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-3.5 text-sm font-bold text-stone-800 transition-colors active:bg-stone-50"
        >
          <MessageCircle className="size-4" />
          Text
        </a>
      </div>
    </div>
  )
}
