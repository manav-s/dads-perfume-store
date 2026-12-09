import { MessageCircle, Phone } from "lucide-react"
import { siteConfig } from "@/lib/site"

export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-stone-200 bg-white px-3 pb-[env(safe-area-inset-bottom)] pt-2.5 lg:hidden">
      <div className="flex gap-2 pb-2.5">
        <a
          href={siteConfig.phoneHref}
          className="flex flex-[1.4] items-center justify-center gap-2 rounded-md bg-primary py-3 text-sm font-semibold text-white"
        >
          <Phone className="size-4" />
          Call the store
        </a>
        <a
          href={siteConfig.textHref}
          className="flex flex-1 items-center justify-center gap-2 rounded-md border border-stone-300 py-3 text-sm font-semibold text-stone-900"
        >
          <MessageCircle className="size-4" />
          Text
        </a>
      </div>
    </div>
  )
}
