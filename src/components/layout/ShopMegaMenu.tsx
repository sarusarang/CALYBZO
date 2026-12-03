import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { SHOP_MEGA_CATEGORIES } from '@/data/navigation'
import { getProductsByCategory } from '@/data/products'
import { EDITORIAL_EASE } from '@/components/animations/variants'
import type { FootwearCategory } from '@/types/store'
import { cn } from '@/lib/utils'

interface ShopMegaMenuProps {
  isOpen: boolean
  onClose: () => void
  onMouseEnter: () => void
  onMouseLeave: () => void
}

export function ShopMegaMenu({
  isOpen,
  onClose,
  onMouseEnter,
  onMouseLeave,
}: ShopMegaMenuProps) {
  const [activeCategory, setActiveCategory] =
    useState<FootwearCategory>('womens')

  const activeCategoryMeta =
    SHOP_MEGA_CATEGORIES.find((item) => item.id === activeCategory) ??
    SHOP_MEGA_CATEGORIES[0]

  const activeProducts = getProductsByCategory(activeCategory).slice(0, 3)

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          className="fixed inset-x-0 top-[74px] z-40 hidden border-t border-black/[0.06] bg-white/96 shadow-[0_30px_70px_-20px_rgba(35,31,32,0.22)] backdrop-blur-2xl lg:block"
        >
          <div className="w-full px-6 py-6 lg:px-10">
            <div className="grid grid-cols-12 gap-6">
              {/* Left Side: Men's, Women's, Kids' Interactive Hover Switcher */}
              <div className="col-span-3 flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#FAF5F7] via-white to-[#EDF5FB] p-4 ring-1 ring-black/[0.05]">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#CC1D5A]/10 px-2.5 py-1 text-[10px] font-bold tracking-[0.18em] text-[#CC1D5A] uppercase">
                    <Sparkles className="size-3" />
                    Shop By Division
                  </span>

                  <div className="mt-3.5 space-y-1.5">
                    {SHOP_MEGA_CATEGORIES.map((category) => {
                      const isActive = category.id === activeCategory
                      return (
                        <Link
                          key={category.id}
                          to={category.href}
                          onMouseEnter={() => setActiveCategory(category.id)}
                          onFocus={() => setActiveCategory(category.id)}
                          onClick={onClose}
                          className={cn(
                            'group relative flex items-center justify-between rounded-xl px-3.5 py-3 transition-colors duration-200',
                            isActive
                              ? 'text-[#231F20]'
                              : 'text-[#645C60] hover:text-[#231F20]'
                          )}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="megaActiveDivision"
                              transition={{
                                type: 'spring',
                                stiffness: 360,
                                damping: 32,
                              }}
                              className="absolute inset-0 rounded-xl bg-white shadow-sm ring-1 ring-black/[0.06]"
                            />
                          )}

                          <div className="relative z-10 flex items-center gap-3">
                            <span
                              className="size-2.5 shrink-0 rounded-full"
                              style={{ backgroundColor: category.accentColor }}
                            />
                            <div>
                              <p className="font-display text-sm font-bold">
                                {category.title}
                              </p>
                              <p className="text-[11px] text-[#645C60]">
                                {category.badge}
                              </p>
                            </div>
                          </div>

                          <ArrowRight
                            className={cn(
                              'relative z-10 size-4 transition-transform duration-200',
                              isActive
                                ? 'translate-x-0.5 text-[#CC1D5A]'
                                : 'opacity-40 group-hover:translate-x-0.5 group-hover:opacity-100'
                            )}
                          />
                        </Link>
                      )
                    })}
                  </div>
                </div>

                <Link
                  to="/shop"
                  onClick={onClose}
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#CC1D5A] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors duration-300 hover:bg-[#00548A]"
                >
                  Browse Full Catalog
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>

              {/* Right Side: Live Products for Hovered Category */}
              <div className="col-span-9 flex flex-col justify-between">
                {/* Category Header & Style Sub-Links */}
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.06] pb-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-display text-lg font-bold text-[#231F20]">
                      {activeCategoryMeta.title}
                    </h3>
                    <span className="text-black/20">·</span>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {activeCategoryMeta.subLinks.map((sub) => (
                        <Link
                          key={sub.label}
                          to={sub.href}
                          onClick={onClose}
                          className="rounded-full bg-[#FAF8F9] px-3 py-1 text-[11px] font-medium text-[#645C60] ring-1 ring-black/[0.05] transition-colors hover:bg-[#FDF0F4] hover:text-[#CC1D5A]"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <Link
                    to={activeCategoryMeta.href}
                    onClick={onClose}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00548A] hover:text-[#CC1D5A]"
                  >
                    <span>View All {activeCategoryMeta.title}</span>
                    <ArrowRight className="size-3.5" />
                  </Link>
                </div>

                {/* 3-Column Animated Product Showcase */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCategory}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                    className="grid grid-cols-3 gap-4"
                  >
                    {activeProducts.map((product, idx) => (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.34,
                          delay: idx * 0.05,
                          ease: EDITORIAL_EASE,
                        }}
                        className="group flex flex-col overflow-hidden rounded-2xl bg-[#FAF8F9] p-3 ring-1 ring-black/[0.06] transition-all duration-300 hover:bg-white hover:shadow-[0_14px_34px_-14px_rgba(204,29,90,0.2)]"
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#ECE6E8]">
                          <Link
                            to={`/shop/${product.category}`}
                            onClick={onClose}
                            className="block h-full w-full"
                          >
                            <img
                              src={product.image}
                              alt={product.name}
                              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                          </Link>

                          {product.badge && (
                            <span
                              className="pointer-events-none absolute top-2.5 left-2.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase"
                              style={{
                                backgroundColor: activeCategoryMeta.accentColor,
                              }}
                            >
                              {product.badge}
                            </span>
                          )}
                        </div>

                        <div className="flex items-end justify-between gap-2 px-1 pt-3 pb-0.5">
                          <div className="min-w-0">
                            <Link
                              to={`/shop/${product.category}`}
                              onClick={onClose}
                              className="block truncate font-display text-sm font-bold text-[#231F20] transition-colors group-hover:text-[#CC1D5A]"
                            >
                              {product.name}
                            </Link>
                            <p className="truncate text-[11px] text-[#645C60]">
                              {product.subtitle}
                            </p>
                          </div>

                          <span className="shrink-0 text-sm font-bold text-[#231F20]">
                            ${product.price}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
