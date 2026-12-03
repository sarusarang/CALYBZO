import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { PRODUCTS } from '@/data/products'
import { SectionHeading } from '@/components/common/SectionHeading'
import { ProductCard } from '@/components/common/ProductCard'
import { MotionSection } from '@/components/animations/MotionSection'
import type { FootwearCategory } from '@/types/store'
import { cn } from '@/lib/utils'

type FilterTab = 'all' | FootwearCategory

const FILTER_TABS: { id: FilterTab; label: string }[] = [
  { id: 'all', label: 'All Drops' },
  { id: 'womens', label: "Women's" },
  { id: 'mens', label: "Men's" },
  { id: 'kids', label: "Kids'" },
]

export function FeaturedFootwear() {
  const [activeTab, setActiveTab] = useState<FilterTab>('all')

  const filteredProducts = useMemo(() => {
    if (activeTab === 'all') return PRODUCTS
    return PRODUCTS.filter((product) => product.category === activeTab)
  }, [activeTab])

  return (
    <section className="relative bg-white py-12 sm:py-14 lg:py-16">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Signature Lineup"
            lines={['Engineered Icons', 'For Daily Poise']}
          />

          {/* Interactive Filter Tabs */}
          <div className="inline-flex w-fit items-center gap-1 rounded-full bg-[#FAF5F7] p-1.5 ring-1 ring-black/[0.06]">
            {FILTER_TABS.map((tab) => {
              const isSelected = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'relative rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-300 sm:px-5 sm:text-sm',
                    isSelected
                      ? 'text-white'
                      : 'text-[#645C60] hover:text-[#231F20]'
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="featuredTabPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#CC1D5A] to-[#00548A] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        <MotionSection
          key={activeTab}
          staggerChildren={0.1}
          className="mt-7 grid grid-cols-2 gap-3 sm:gap-5 lg:mt-9 lg:grid-cols-4 lg:gap-5"
        >
          {filteredProducts.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </MotionSection>
      </div>
    </section>
  )
}
