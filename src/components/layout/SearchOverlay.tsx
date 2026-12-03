import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, X, ArrowUpRight } from 'lucide-react'
import { PRODUCTS } from '@/data/products'
import { useStore } from '@/context/store-context'
import { EDITORIAL_EASE } from '@/components/animations/variants'

export function SearchOverlay() {
  const { isSearchOpen, closeSearch, jumpToFootwear } = useStore()
  const [query, setQuery] = useState('')

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return PRODUCTS.slice(0, 4)
    return PRODUCTS.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    )
  }, [query])

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#140D11]/65 px-4 pt-20 backdrop-blur-md"
          onClick={closeSearch}
        >
          <motion.div
            initial={{ opacity: 0, y: -18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-black/[0.08]"
          >
            <div className="flex items-center gap-3 border-b border-black/[0.06] px-5 py-4">
              <Search className="size-5 text-[#CC1D5A]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Men's, Women's, Kids' sneakers..."
                className="flex-1 bg-transparent text-base text-[#231F20] placeholder:text-[#645C60] focus:outline-none"
              />
              <button
                type="button"
                onClick={closeSearch}
                aria-label="Close search"
                className="inline-flex size-8 items-center justify-center rounded-full bg-[#F3ECEF] text-[#231F20] hover:bg-[#CC1D5A] hover:text-white"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-5">
              <p className="text-[11px] font-bold tracking-[0.18em] text-[#00548A] uppercase">
                {query.trim() ? 'Matching Footwear' : 'Popular Silhouettes'}
              </p>

              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {results.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => {
                      closeSearch()
                      jumpToFootwear(product.category)
                    }}
                    className="group flex items-center gap-3 rounded-2xl bg-[#FAF8F9] p-2.5 text-left ring-1 ring-black/[0.04] transition-all hover:bg-white hover:shadow-md"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="size-16 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-display text-sm font-bold text-[#231F20] group-hover:text-[#CC1D5A]">
                        {product.name}
                      </p>
                      <p className="truncate text-xs text-[#645C60]">
                        {product.subtitle}
                      </p>
                      <p className="mt-1 text-xs font-bold text-[#00548A]">
                        MRP ₹{product.price.toFixed(2).padStart(5, '0')}
                      </p>
                    </div>
                    <ArrowUpRight className="size-4 text-[#645C60] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#CC1D5A]" />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
