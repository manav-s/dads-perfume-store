import { siteConfig } from "@/lib/site"

export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-night/95 px-3 pb-[env(safe-area-inset-bottom)] pt-2.5 backdrop-blur lg:hidden">
      <div className="flex gap-2 pb-2.5 text-xs font-medium uppercase tracking-[0.14em]">
        <a href={siteConfig.phoneHref} className="flex flex-[1.4] items-center justify-center bg-gold py-3.5 text-night">
          Call the store
        </a>
        <a href={siteConfig.textHref} className="flex flex-1 items-center justify-center border border-gold py-3.5 text-gold">
          Text us
        </a>
      </div>
    </div>
  )
}
