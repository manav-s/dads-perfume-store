import { Star } from "lucide-react"

export function GoogleReviewsMark({ compact = false }: { compact?: boolean }) {
  return (
    <div className="inline-flex items-center gap-2" aria-label="Google reviews">
      <span className="font-sans text-lg font-bold tracking-[-0.08em]" aria-hidden="true">
        <span className="text-[#4285f4]">G</span>
        <span className="text-[#ea4335]">o</span>
        <span className="text-[#fbbc05]">o</span>
        <span className="text-[#4285f4]">g</span>
        <span className="text-[#34a853]">l</span>
        <span className="text-[#ea4335]">e</span>
      </span>
      {!compact && (
        <>
          <span className="h-4 w-px bg-current opacity-20" aria-hidden="true" />
          <span className="flex items-center gap-1 text-xs font-bold">
            <Star className="size-3 fill-[#fbbc05] text-[#fbbc05]" />
            Reviews
          </span>
        </>
      )}
    </div>
  )
}
