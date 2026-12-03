import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronDown, Heart, Menu, Search } from 'lucide-react'
import { PRIMARY_NAV_ITEMS } from '@/data/navigation'
import { useScrollPosition } from '@/hooks/useScrollPosition'
import { useStore } from '@/context/store-context'
import { BrandLogo } from '@/components/common/BrandLogo'
import { ShopMegaMenu } from '@/components/layout/ShopMegaMenu'
import { MobileDrawer } from '@/components/layout/MobileDrawer'
import { EDITORIAL_EASE } from '@/components/animations/variants'
import { cn } from '@/lib/utils'

export function Navbar() {
  const { pathname } = useLocation()
  const isScrolled = useScrollPosition(24)
  const { wishlist, openSearch } = useStore()

  const [shopOpenPath, setShopOpenPath] = useState<string | null>(null)
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null)
  const closeTimerRef = useRef<number | null>(null)

  const isShopOpen = shopOpenPath === pathname
  const isMobileOpen = mobileOpenPath === pathname
  const isTransparent = pathname === '/' && !isScrolled && !isShopOpen

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }

  const handleShopEnter = () => {
    clearCloseTimer()
    setShopOpenPath(pathname)
  }

  const handleShopLeave = () => {
    clearCloseTimer()
    closeTimerRef.current = window.setTimeout(() => {
      setShopOpenPath(null)
    }, 160)
  }

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShopOpenPath(null)
        setMobileOpenPath(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      clearCloseTimer()
    }
  }, [])

  return (
    <>
      <motion.header
        initial={false}
        animate={{
          backgroundColor: isTransparent
            ? 'rgba(255, 255, 255, 0)'
            : 'rgba(255, 255, 255, 0.92)',
          borderBottomColor: isTransparent
            ? 'rgba(0, 0, 0, 0)'
            : 'rgba(35, 31, 32, 0.07)',
          boxShadow: isTransparent
            ? '0 0 0 0 rgba(0, 0, 0, 0)'
            : '0 10px 34px -12px rgba(35, 31, 32, 0.14)',
        }}
        transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
        className={cn(
          'fixed inset-x-0 top-0 z-40 border-b transition-colors duration-500',
          isTransparent
            ? 'text-white backdrop-blur-none'
            : 'text-[#231F20] backdrop-blur-xl'
        )}
      >
        <div className="flex h-[74px] w-full items-center justify-between px-4 sm:px-6 lg:px-10">
          {/* Left: Mobile Trigger + Direct Brand Logo */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileOpenPath(pathname)}
              aria-label="Open navigation menu"
              className={cn(
                'inline-flex size-10 items-center justify-center rounded-full transition-colors duration-300 lg:hidden',
                isTransparent
                  ? 'bg-white/12 text-white hover:bg-white/22'
                  : 'bg-[#F3ECEF] text-[#231F20] hover:bg-[#CC1D5A]/10 hover:text-[#CC1D5A]'
              )}
            >
              <Menu className="size-5" />
            </button>

            <BrandLogo size="md" overDark={isTransparent} />
          </div>

          {/* Center: Desktop Nav Links + Shop Mega Dropdown */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive =
                item.href === '/shop'
                  ? pathname === '/shop' || isShopOpen
                  : pathname === item.href

              if (item.hasDropdown) {
                return (
                  <div
                    key={item.label}
                    onMouseEnter={handleShopEnter}
                    onMouseLeave={handleShopLeave}
                    className="relative"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setShopOpenPath((prev) =>
                          prev === pathname ? null : pathname
                        )
                      }
                      aria-expanded={isShopOpen}
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-all duration-300',
                        isTransparent
                          ? 'text-white/95 hover:bg-white/12 hover:text-white'
                          : isActive
                            ? 'bg-[#CC1D5A]/10 text-[#CC1D5A]'
                            : 'text-[#231F20]/85 hover:bg-[#FAF5F7] hover:text-[#CC1D5A]'
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          'size-3.5 transition-transform duration-300',
                          isShopOpen && 'rotate-180'
                        )}
                      />
                    </button>
                  </div>
                )
              }

              return (
                <Link
                  key={item.label}
                  to={item.href}
                  className={cn(
                    'rounded-full px-4 py-2 text-sm font-medium transition-all duration-300',
                    isTransparent
                      ? isActive
                        ? 'bg-white/16 text-white'
                        : 'text-white/90 hover:bg-white/12 hover:text-white'
                      : isActive
                        ? 'bg-[#CC1D5A]/10 font-semibold text-[#CC1D5A]'
                        : 'text-[#231F20]/85 hover:bg-[#FAF5F7] hover:text-[#CC1D5A]'
                  )}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          {/* Right: Action Icons (Search & Saved Wishlist) */}
          <div className="flex items-center gap-1 sm:gap-1.5">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search footwear"
              className={cn(
                'inline-flex size-10 items-center justify-center rounded-full transition-colors duration-300',
                isTransparent
                  ? 'text-white/95 hover:bg-white/12 hover:text-white'
                  : 'text-[#231F20] hover:bg-[#F3ECEF] hover:text-[#CC1D5A]'
              )}
            >
              <Search className="size-[19px]" strokeWidth={1.75} />
            </button>

            <Link
              to="/shop"
              aria-label="Saved footwear"
              className={cn(
                'relative inline-flex size-10 items-center justify-center rounded-full transition-colors duration-300',
                isTransparent
                  ? 'text-white/95 hover:bg-white/12 hover:text-white'
                  : 'text-[#231F20] hover:bg-[#F3ECEF] hover:text-[#CC1D5A]'
              )}
            >
              <Heart className="size-[19px]" strokeWidth={1.75} />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1.5 inline-flex min-w-4 items-center justify-center rounded-full bg-[#CC1D5A] px-1 text-[9px] font-bold text-white">
                  {wishlist.length}
                </span>
              )}
            </Link>
          </div>
        </div>
      </motion.header>

      <ShopMegaMenu
        isOpen={isShopOpen}
        onClose={() => setShopOpenPath(null)}
        onMouseEnter={handleShopEnter}
        onMouseLeave={handleShopLeave}
      />

      <MobileDrawer
        isOpen={isMobileOpen}
        onClose={() => setMobileOpenPath(null)}
      />
    </>
  )
}
