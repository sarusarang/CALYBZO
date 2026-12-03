import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, X, ArrowRight, Sparkles } from 'lucide-react'
import {
  PRIMARY_NAV_ITEMS,
  SHOP_MEGA_CATEGORIES,
} from '@/data/navigation'
import { BrandLogo } from '@/components/common/BrandLogo'
import { EDITORIAL_EASE } from '@/components/animations/variants'
import { cn } from '@/lib/utils'

interface MobileDrawerProps {
  isOpen: boolean
  onClose: () => void
}

export function MobileDrawer({ isOpen, onClose }: MobileDrawerProps) {
  const [isShopExpanded, setIsShopExpanded] = useState(true)

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#140D11]/60 backdrop-blur-sm lg:hidden"
          />

          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
            data-lenis-prevent
            className="fixed inset-y-0 left-0 z-50 flex w-[88%] max-w-sm flex-col bg-[#FAF8F9] shadow-2xl lg:hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-black/[0.06] bg-white px-5 py-3.5">
              <BrandLogo size="sm" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="inline-flex size-10 items-center justify-center rounded-full bg-[#F3ECEF] text-[#231F20] transition-colors active:scale-95"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5 pb-24">
              {/* Interactive Shop Accordion */}
              <div className="overflow-hidden rounded-2xl bg-white p-4 shadow-xs ring-1 ring-black/[0.05]">
                <button
                  type="button"
                  onClick={() => setIsShopExpanded((prev) => !prev)}
                  className="flex w-full items-center justify-between text-left"
                >
                  <span className="flex items-center gap-2 font-display text-lg font-bold text-[#231F20]">
                    <span className="inline-flex size-7 items-center justify-center rounded-lg bg-[#CC1D5A]/10 text-[#CC1D5A]">
                      <Sparkles className="size-4" />
                    </span>
                    Shop Footwear
                  </span>
                  <ChevronDown
                    className={cn(
                      'size-5 text-[#645C60] transition-transform duration-300',
                      isShopExpanded && 'rotate-180 text-[#CC1D5A]'
                    )}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isShopExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.38, ease: EDITORIAL_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 space-y-3">
                        {SHOP_MEGA_CATEGORIES.map((category) => (
                          <Link
                            key={category.id}
                            to={category.href}
                            onClick={onClose}
                            className="flex items-center gap-3.5 rounded-xl bg-[#FAF8F9] p-2.5 ring-1 ring-black/[0.04] transition-all active:scale-[0.99]"
                          >
                            <img
                              src={category.image}
                              alt={category.title}
                              className="size-16 shrink-0 rounded-lg object-cover"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2">
                                <span className="font-display text-sm font-bold text-[#231F20]">
                                  {category.title}
                                </span>
                                <span
                                  className="rounded-full px-2 py-0.5 text-[9px] font-bold text-white uppercase"
                                  style={{ backgroundColor: category.accentColor }}
                                >
                                  {category.badge}
                                </span>
                              </div>
                              <p className="mt-0.5 line-clamp-1 text-xs text-[#645C60]">
                                {category.subLinks.map((s) => s.label).join(' · ')}
                              </p>
                            </div>
                            <ArrowRight className="size-4 shrink-0 text-[#645C60]" />
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Primary Route Links */}
              <nav className="mt-5 space-y-1.5">
                {PRIMARY_NAV_ITEMS.filter((item) => !item.hasDropdown).map(
                  (item) => (
                    <Link
                      key={item.href}
                      to={item.href}
                      onClick={onClose}
                      className="flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-semibold text-[#231F20] transition-colors hover:bg-white active:bg-[#CC1D5A]/8"
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="size-4 text-[#645C60]" />
                    </Link>
                  )
                )}
              </nav>

              {/* Editorial Promo Card */}
              <div className="mt-6 rounded-2xl bg-gradient-to-br from-[#CC1D5A] to-[#00548A] p-5 text-white shadow-lg">
                <p className="text-[10px] font-bold tracking-[0.2em] text-white/80 uppercase">
                  Honouring Your Dignity
                </p>
                <p className="mt-1.5 font-display text-lg font-bold">
                  New Season Crimson &amp; Ocean Edit
                </p>
                <Link
                  to="/shop"
                  onClick={onClose}
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#231F20]"
                >
                  Shop All Footwear
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
