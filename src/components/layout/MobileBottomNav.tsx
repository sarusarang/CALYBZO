import { motion } from 'framer-motion'
import { Home, LayoutGrid, Menu, Search } from 'lucide-react'
import { useStore } from '@/context/store-context'
import { useScrollPosition } from '@/hooks/useScrollPosition'
import { smoothScrollTo } from '@/hooks/useLenis'
import { cn } from '@/lib/utils'

interface MobileBottomNavProps {
  onOpenMenu: () => void
}

/**
 * Native app-style sticky bottom navigation bar for mobile screens.
 */
export function MobileBottomNav({ onOpenMenu }: MobileBottomNavProps) {
  const { jumpToFootwear, openSearch } = useStore()
  const isScrolled = useScrollPosition(120)

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] lg:hidden">
      <nav
        aria-label="Mobile quick navigation"
        className="mx-auto flex max-w-md items-center justify-around rounded-2xl border border-black/[0.08] bg-white/92 px-2 py-2 shadow-[0_12px_36px_-10px_rgba(35,31,32,0.28)] backdrop-blur-xl"
      >
        <button
          type="button"
          onClick={() => smoothScrollTo(0, 0)}
          className={cn(
            'relative flex flex-col items-center gap-0.5 rounded-xl px-4 py-1.5 text-[11px] font-semibold transition-colors',
            !isScrolled ? 'text-[#CC1D5A]' : 'text-[#645C60]'
          )}
        >
          {!isScrolled && (
            <motion.span
              layoutId="mobileBottomActive"
              className="absolute inset-0 -z-10 rounded-xl bg-[#CC1D5A]/10"
            />
          )}
          <Home className="size-4.5" />
          <span>Home</span>
        </button>

        <button
          type="button"
          onClick={() => jumpToFootwear('all')}
          className={cn(
            'relative flex flex-col items-center gap-0.5 rounded-xl px-4 py-1.5 text-[11px] font-semibold transition-colors',
            isScrolled ? 'text-[#CC1D5A]' : 'text-[#645C60]'
          )}
        >
          {isScrolled && (
            <motion.span
              layoutId="mobileBottomActive"
              className="absolute inset-0 -z-10 rounded-xl bg-[#CC1D5A]/10"
            />
          )}
          <LayoutGrid className="size-4.5" />
          <span>Footwear</span>
        </button>

        <button
          type="button"
          onClick={openSearch}
          className="flex flex-col items-center gap-0.5 rounded-xl px-4 py-1.5 text-[11px] font-semibold text-[#645C60] active:text-[#CC1D5A]"
        >
          <Search className="size-4.5" />
          <span>Search</span>
        </button>

        <button
          type="button"
          onClick={onOpenMenu}
          className="flex flex-col items-center gap-0.5 rounded-xl px-4 py-1.5 text-[11px] font-semibold text-[#645C60] active:text-[#CC1D5A]"
        >
          <Menu className="size-4.5" />
          <span>Categories</span>
        </button>
      </nav>
    </div>
  )
}
