import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Home, Sparkles, X } from 'lucide-react'
import { SHOP_MEGA_CATEGORIES } from '@/data/navigation'
import { BrandLogo } from '@/components/common/BrandLogo'
import { useStore, type FootwearFilter } from '@/context/store-context'
import { smoothScrollTo } from '@/hooks/useLenis'
import { EDITORIAL_EASE } from '@/components/animations/variants'

interface MobileDrawerProps {
  isOpen: boolean
  onClose: () => void
}

export function MobileDrawer({ isOpen, onClose }: MobileDrawerProps) {
  const { jumpToFootwear } = useStore()

  const handleSelectCategory = (category: FootwearFilter) => {
    onClose()
    window.setTimeout(() => {
      jumpToFootwear(category)
    }, 150)
  }

  const handleHome = () => {
    onClose()
    window.setTimeout(() => {
      smoothScrollTo(0, 0)
    }, 150)
  }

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
              <button
                type="button"
                onClick={handleHome}
                className="flex w-full items-center justify-between rounded-2xl bg-white px-4 py-3.5 text-left text-base font-semibold text-[#231F20] shadow-xs ring-1 ring-black/[0.05] active:bg-[#FDF0F4]"
              >
                <span className="flex items-center gap-2.5">
                  <Home className="size-4.5 text-[#CC1D5A]" />
                  Home
                </span>
                <ArrowRight className="size-4 text-[#645C60]" />
              </button>

              <div className="mt-4 rounded-2xl bg-white p-4 shadow-xs ring-1 ring-black/[0.05]">
                <div className="flex items-center gap-2 font-display text-base font-bold text-[#231F20]">
                  <span className="inline-flex size-7 items-center justify-center rounded-lg bg-[#CC1D5A]/10 text-[#CC1D5A]">
                    <Sparkles className="size-4" />
                  </span>
                  Browse Footwear
                </div>

                <div className="mt-3.5 space-y-2.5">
                  {SHOP_MEGA_CATEGORIES.map((category) => (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => handleSelectCategory(category.id)}
                      className="flex w-full items-center gap-3.5 rounded-xl bg-[#FAF8F9] p-2.5 text-left ring-1 ring-black/[0.04] transition-all active:scale-[0.99]"
                    >
                      <img
                        src={category.image}
                        alt={category.title}
                        className="size-14 shrink-0 rounded-lg object-cover"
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
                          {category.tagline}
                        </p>
                      </div>
                      <ArrowRight className="size-4 shrink-0 text-[#645C60]" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 rounded-2xl bg-gradient-to-br from-[#CC1D5A] to-[#00548A] p-5 text-white shadow-lg">
                <p className="text-[10px] font-bold tracking-[0.2em] text-white/80 uppercase">
                  Honouring Your Dignity
                </p>
                <p className="mt-1.5 font-display text-lg font-bold">
                  Engineered Icons For Daily Poise
                </p>
                <button
                  type="button"
                  onClick={() => handleSelectCategory('all')}
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#231F20]"
                >
                  View All Drops
                  <ArrowRight className="size-3.5" />
                </button>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
