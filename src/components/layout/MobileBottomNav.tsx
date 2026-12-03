import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, LayoutGrid, Menu, Search } from 'lucide-react'
import { useStore } from '@/context/store-context'
import { cn } from '@/lib/utils'

interface MobileBottomNavProps {
  onOpenMenu: () => void
}

/**
 * Native app-style sticky bottom navigation bar for mobile screens.
 */
export function MobileBottomNav({ onOpenMenu }: MobileBottomNavProps) {
  const { pathname } = useLocation()
  const { openSearch } = useStore()

  const isHome = pathname === '/'
  const isShop = pathname.startsWith('/shop')

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] lg:hidden">
      <nav
        aria-label="Mobile quick navigation"
        className="mx-auto flex max-w-md items-center justify-around rounded-2xl border border-black/[0.08] bg-white/92 px-2 py-2 shadow-[0_12px_36px_-10px_rgba(35,31,32,0.28)] backdrop-blur-xl"
      >
        <Link
          to="/"
          className={cn(
            'relative flex flex-col items-center gap-0.5 rounded-xl px-4 py-1.5 text-[11px] font-semibold transition-colors',
            isHome ? 'text-[#CC1D5A]' : 'text-[#645C60]'
          )}
        >
          {isHome && (
            <motion.span
              layoutId="mobileBottomActive"
              className="absolute inset-0 -z-10 rounded-xl bg-[#CC1D5A]/10"
            />
          )}
          <Home className="size-4.5" />
          <span>Home</span>
        </Link>

        <Link
          to="/shop"
          className={cn(
            'relative flex flex-col items-center gap-0.5 rounded-xl px-4 py-1.5 text-[11px] font-semibold transition-colors',
            isShop ? 'text-[#CC1D5A]' : 'text-[#645C60]'
          )}
        >
          {isShop && (
            <motion.span
              layoutId="mobileBottomActive"
              className="absolute inset-0 -z-10 rounded-xl bg-[#CC1D5A]/10"
            />
          )}
          <LayoutGrid className="size-4.5" />
          <span>Shop</span>
        </Link>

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
