import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Feather,
  Footprints,
  Layers,
  LayoutGrid,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Truck,
  Wind,
  X,
} from 'lucide-react'
import { PRODUCTS, getProductsByCategory } from '@/data/products'
import { SHOP_MEGA_CATEGORIES } from '@/data/navigation'
import { ProductCard } from '@/components/common/ProductCard'
import { FilterDropdown, type FilterOption } from '@/components/shop/FilterDropdown'
import { MotionFade, MotionSection } from '@/components/animations/MotionSection'
import { SeoHead } from '@/components/seo/SeoHead'
import { EDITORIAL_EASE } from '@/components/animations/variants'
import { cn } from '@/lib/utils'

const CATEGORY_TABS = [
  { id: 'all', label: 'All Footwear', href: '/shop', icon: LayoutGrid },
  { id: 'womens', label: "Women's", href: '/shop/womens', icon: Sparkles },
  { id: 'mens', label: "Men's", href: '/shop/mens', icon: Footprints },
  { id: 'kids', label: "Kids'", href: '/shop/kids', icon: Feather },
]

const FEATURE_PILLS = [
  { icon: Feather, title: 'Lightweight', subtitle: 'All-day comfort' },
  { icon: Layers, title: 'Durable', subtitle: 'Built to last' },
  { icon: Wind, title: 'Breathable', subtitle: 'Stay fresh' },
]

const STYLE_OPTIONS: FilterOption[] = [
  { value: 'all', label: 'All Styles' },
  { value: 'court', label: 'Court' },
  { value: 'runners', label: 'Runners' },
  { value: 'platforms', label: 'Platforms' },
  { value: 'straps', label: 'Easy Straps' },
]

const SIZE_OPTIONS: FilterOption[] = [
  'All',
  'US 5',
  'US 6',
  'US 7',
  'US 8',
  'US 9',
  'US 10',
  'US 11',
  'US 12',
  '1Y',
  '2Y',
  '3Y',
].map((value) => ({ value, label: value }))

const PRICE_OPTIONS: FilterOption[] = [
  { value: 'all', label: 'All Prices' },
  { value: 'under-100', label: 'Under $100' },
  { value: '100-155', label: '$100 – $155' },
  { value: '155-plus', label: '$155+' },
]

const COLOR_OPTIONS: FilterOption[] = [
  { value: 'all', label: 'All Colors' },
  { value: 'crimson', label: 'Crimson', hex: '#CC1D5A' },
  { value: 'navy', label: 'Ocean Navy', hex: '#00548A' },
  { value: 'neutral', label: 'Ivory / Charcoal', hex: '#231F20' },
]

const MATERIAL_OPTIONS: FilterOption[] = [
  'All',
  'Leather',
  'Knit Mesh',
  'Suede',
].map((value) => ({ value, label: value }))

const SORT_OPTIONS: FilterOption[] = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
]

type FilterMenuKey =
  | 'style'
  | 'size'
  | 'price'
  | 'color'
  | 'material'
  | 'sort'
  | null

export function ShopPage() {
  const { category } = useParams<{ category?: string }>()
  const [searchParams, setSearchParams] = useSearchParams()

  const activeCategory =
    category && ['mens', 'womens', 'kids'].includes(category)
      ? category
      : 'all'

  const styleParam = searchParams.get('style') ?? 'all'

  const [selectedStyle, setSelectedStyle] = useState(styleParam)
  const [selectedSize, setSelectedSize] = useState('All')
  const [selectedPrice, setSelectedPrice] = useState('all')
  const [selectedColor, setSelectedColor] = useState('all')
  const [selectedMaterial, setSelectedMaterial] = useState('All')
  const [sortBy, setSortBy] = useState('newest')
  const [openMenu, setOpenMenu] = useState<FilterMenuKey>(null)
  const [isMobileSheetOpen, setIsMobileSheetOpen] = useState(false)

  const filterBarRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (
        filterBarRef.current &&
        !filterBarRef.current.contains(event.target as Node)
      ) {
        setOpenMenu(null)
      }
    }
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenu(null)
        setIsMobileSheetOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutside)
    window.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      window.removeEventListener('keydown', handleKey)
    }
  }, [])

  const categoryMeta = SHOP_MEGA_CATEGORIES.find(
    (item) => item.id === activeCategory
  )

  const effectiveStyle = styleParam !== 'all' ? styleParam : selectedStyle

  const categoryProducts = useMemo(
    () => getProductsByCategory(activeCategory),
    [activeCategory]
  )

  const filteredProducts = useMemo(() => {
    const list = categoryProducts.filter((product) => {
      if (effectiveStyle !== 'all' && product.subCategory !== effectiveStyle) {
        return false
      }
      if (selectedSize !== 'All' && !product.sizes.includes(selectedSize)) {
        return false
      }
      if (selectedPrice === 'under-100' && product.price >= 100) {
        return false
      }
      if (
        selectedPrice === '100-155' &&
        (product.price < 100 || product.price > 155)
      ) {
        return false
      }
      if (selectedPrice === '155-plus' && product.price < 155) {
        return false
      }
      if (selectedColor !== 'all') {
        const matchesColor = product.colors.some((c) => {
          const lower = c.name.toLowerCase()
          if (selectedColor === 'crimson') {
            return lower.includes('crimson') || lower.includes('berry')
          }
          if (selectedColor === 'navy') {
            return lower.includes('navy') || lower.includes('ocean')
          }
          return (
            lower.includes('charcoal') ||
            lower.includes('obsidian') ||
            lower.includes('ivory') ||
            lower.includes('sand')
          )
        })
        if (!matchesColor) return false
      }
      if (
        selectedMaterial !== 'All' &&
        product.material !== selectedMaterial
      ) {
        return false
      }
      return true
    })

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price)
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price)
    }
    return list
  }, [
    categoryProducts,
    effectiveStyle,
    selectedSize,
    selectedPrice,
    selectedColor,
    selectedMaterial,
    sortBy,
  ])

  const activeFilterCount = useMemo(() => {
    let count = 0
    if (effectiveStyle !== 'all') count += 1
    if (selectedSize !== 'All') count += 1
    if (selectedPrice !== 'all') count += 1
    if (selectedColor !== 'all') count += 1
    if (selectedMaterial !== 'All') count += 1
    return count
  }, [
    effectiveStyle,
    selectedSize,
    selectedPrice,
    selectedColor,
    selectedMaterial,
  ])

  const clearAllFilters = () => {
    setSelectedStyle('all')
    setSelectedSize('All')
    setSelectedPrice('all')
    setSelectedColor('all')
    setSelectedMaterial('All')
    setSortBy('newest')
    setOpenMenu(null)
    if (styleParam !== 'all') {
      setSearchParams({})
    }
  }

  const heroTitleFirst =
    activeCategory === 'womens'
      ? "Women's"
      : activeCategory === 'mens'
        ? "Men's"
        : activeCategory === 'kids'
          ? "Kids'"
          : 'All'

  const heroSubtitle = categoryMeta
    ? categoryMeta.tagline
    : 'Sculpted silhouettes engineered for effortless poise across every division.'

  const showcaseImage =
    activeCategory === 'mens'
      ? '/images/cat-mens.jpg'
      : activeCategory === 'kids'
        ? '/images/cat-kids.jpg'
        : '/images/cat-womens.jpg'

  const seoTitle =
    activeCategory === 'all'
      ? 'Shop All Footwear | CALYBZO Sneakers & Runners'
      : `${heroTitleFirst} Footwear | CALYBZO Official Store`

  const seoPath =
    activeCategory === 'all' ? '/shop' : `/shop/${activeCategory}`

  return (
    <div className="pt-[74px]">
      <SeoHead
        title={seoTitle}
        description={heroSubtitle}
        path={seoPath}
        image={showcaseImage}
        imageAlt={`${heroTitleFirst} Footwear by CALYBZO`}
      />

      {/* Gradient Storefront Header Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FDF0F4] via-[#F9DFEA] to-[#EDF5FB] pt-7 pb-14 sm:pt-10 sm:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[14%] size-[420px] rounded-full bg-white/45 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 left-[28%] size-[360px] rounded-full bg-[#CC1D5A]/8 blur-3xl"
        />

        <div className="relative w-full px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-7 lg:grid-cols-12">
            {/* Left Column */}
            <div className="lg:col-span-6">
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
                className="inline-flex items-center rounded-full bg-[#CC1D5A]/12 px-3.5 py-1 text-[11px] font-bold tracking-[0.18em] text-[#CC1D5A] uppercase"
              >
                Calybzo Storefront
              </motion.span>

              <motion.h1
                key={activeCategory}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
                className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#231F20] sm:text-5xl lg:text-[3.35rem]"
              >
                {heroTitleFirst}{' '}
                <span className="bg-gradient-to-r from-[#CC1D5A] to-[#00548A] bg-clip-text text-transparent">
                  Footwear
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.1, ease: EDITORIAL_EASE }}
                className="mt-2 max-w-lg text-sm leading-relaxed text-[#645C60] sm:text-base"
              >
                {heroSubtitle}
              </motion.p>

              {/* Category Selector Pills (Horizontally scrollable on compact phones) */}
              <div className="mt-5 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar sm:mt-6 sm:flex-wrap">
                {CATEGORY_TABS.map((tab) => {
                  const selected = activeCategory === tab.id
                  const Icon = tab.icon
                  return (
                    <Link
                      key={tab.id}
                      to={tab.href}
                      onClick={() => setOpenMenu(null)}
                      className={cn(
                        'relative inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-300 sm:px-5 sm:py-2.5 sm:text-sm',
                        selected
                          ? 'text-white shadow-[0_10px_24px_-8px_rgba(204,29,90,0.5)]'
                          : 'bg-white/90 text-[#231F20] shadow-xs ring-1 ring-black/[0.06] hover:bg-white hover:text-[#CC1D5A]'
                      )}
                    >
                      {selected && (
                        <motion.span
                          layoutId="shopCategoryPill"
                          transition={{
                            type: 'spring',
                            stiffness: 340,
                            damping: 30,
                          }}
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-[#CC1D5A] to-[#9E1344]"
                        />
                      )}
                      <Icon className="relative z-10 size-3.5" />
                      <span className="relative z-10">{tab.label}</span>
                    </Link>
                  )
                })}
              </div>
            </div>

            {/* Right Column: Pedestal Sneaker + Feature Pills */}
            <div className="relative flex flex-col items-center justify-between gap-5 sm:flex-row lg:col-span-6 lg:justify-end lg:gap-8">
              <div className="relative flex items-center justify-center">
                <div className="absolute size-52 rounded-full border border-white/75 bg-white/35 shadow-[0_0_50px_rgba(204,29,90,0.18)] backdrop-blur-xs sm:size-68" />
                <AnimatePresence mode="wait">
                  <motion.div
                    key={showcaseImage}
                    initial={{ opacity: 0, scale: 0.92, y: 14 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -10 }}
                    transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
                    className="relative z-10 size-44 overflow-hidden rounded-3xl border-4 border-white/85 bg-[#F3ECEF] shadow-[0_24px_50px_-20px_rgba(35,31,32,0.3)] sm:size-60"
                  >
                    <img
                      src={showcaseImage}
                      alt={`${heroTitleFirst} Footwear`}
                      className="h-full w-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
                <Sparkles className="absolute right-1 bottom-4 z-20 size-5 text-[#CC1D5A]" />
              </div>

              <MotionFade
                delay={0.18}
                className="grid w-full grid-cols-3 gap-2 sm:flex sm:w-auto sm:flex-col sm:gap-2.5"
              >
                {FEATURE_PILLS.map((pill) => {
                  const Icon = pill.icon
                  return (
                    <div
                      key={pill.title}
                      className="flex flex-col items-center gap-1.5 rounded-2xl border border-white/80 bg-white/78 p-2.5 text-center shadow-sm backdrop-blur-md sm:flex-row sm:gap-3 sm:px-3.5 sm:py-2.5 sm:text-left"
                    >
                      <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-xl bg-[#CC1D5A]/10 text-[#CC1D5A] sm:size-8">
                        <Icon className="size-3.5 sm:size-4" />
                      </span>
                      <div className="leading-tight">
                        <p className="text-[11px] font-bold text-[#231F20] sm:text-xs">
                          {pill.title}
                        </p>
                        <p className="hidden text-[11px] text-[#645C60] sm:block">
                          {pill.subtitle}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </MotionFade>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Filter Bar (Desktop Dropdowns + Mobile App Filter Trigger) */}
      <section className="relative z-20 -mt-7 w-full px-4 sm:-mt-8 sm:px-6 lg:px-8">
        <div
          ref={filterBarRef}
          className="rounded-2xl border border-black/[0.06] bg-white px-3 py-2.5 shadow-[0_18px_46px_-18px_rgba(35,31,32,0.18)] sm:px-5 sm:py-3"
        >
          {/* Mobile Compact App Filter Bar (< md) */}
          <div className="flex items-center justify-between gap-2 md:hidden">
            <button
              type="button"
              onClick={() => setIsMobileSheetOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#FDF0F4] px-3.5 py-2 text-xs font-bold text-[#CC1D5A]"
            >
              <SlidersHorizontal className="size-3.5" />
              <span>Filter &amp; Sort</span>
              {activeFilterCount > 0 && (
                <span className="inline-flex size-5 items-center justify-center rounded-full bg-[#CC1D5A] text-[10px] font-bold text-white">
                  {activeFilterCount}
                </span>
              )}
            </button>

            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {STYLE_OPTIONS.slice(1).map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    const next =
                      effectiveStyle === opt.value ? 'all' : opt.value
                    setSelectedStyle(next)
                    if (styleParam !== 'all') setSearchParams({})
                  }}
                  className={cn(
                    'shrink-0 rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors',
                    effectiveStyle === opt.value
                      ? 'bg-[#231F20] text-white'
                      : 'bg-[#FAF8F9] text-[#645C60]'
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Desktop / Tablet Filter Bar (md+) */}
          <div className="hidden flex-wrap items-center justify-between gap-2.5 md:flex">
            <div className="flex flex-1 flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 rounded-xl bg-[#FDF0F4] px-3.5 py-2 text-xs font-bold text-[#CC1D5A]">
                <SlidersHorizontal className="size-3.5" />
                <span>Filters</span>
                <span className="inline-flex size-5 items-center justify-center rounded-full bg-[#CC1D5A] text-[10px] font-bold text-white">
                  {activeFilterCount}
                </span>
              </div>

              <span className="h-6 w-px bg-black/10" />

              <FilterDropdown
                label={`Style${effectiveStyle !== 'all' ? `: ${effectiveStyle}` : ''}`}
                isActive={effectiveStyle !== 'all'}
                isOpen={openMenu === 'style'}
                onToggle={() =>
                  setOpenMenu((prev) => (prev === 'style' ? null : 'style'))
                }
                options={STYLE_OPTIONS}
                selectedValue={effectiveStyle}
                onSelect={(val) => {
                  setSelectedStyle(val)
                  if (styleParam !== 'all') setSearchParams({})
                  setOpenMenu(null)
                }}
              />

              <FilterDropdown
                label={`Size${selectedSize !== 'All' ? `: ${selectedSize}` : ''}`}
                isActive={selectedSize !== 'All'}
                isOpen={openMenu === 'size'}
                onToggle={() =>
                  setOpenMenu((prev) => (prev === 'size' ? null : 'size'))
                }
                options={SIZE_OPTIONS}
                selectedValue={selectedSize}
                columns={3}
                onSelect={(val) => {
                  setSelectedSize(val)
                  setOpenMenu(null)
                }}
              />

              <FilterDropdown
                label={
                  PRICE_OPTIONS.find((p) => p.value === selectedPrice)?.label ??
                  'Price'
                }
                isActive={selectedPrice !== 'all'}
                isOpen={openMenu === 'price'}
                onToggle={() =>
                  setOpenMenu((prev) => (prev === 'price' ? null : 'price'))
                }
                options={PRICE_OPTIONS}
                selectedValue={selectedPrice}
                onSelect={(val) => {
                  setSelectedPrice(val)
                  setOpenMenu(null)
                }}
              />

              <FilterDropdown
                label={`Color${selectedColor !== 'all' ? `: ${selectedColor}` : ''}`}
                isActive={selectedColor !== 'all'}
                isOpen={openMenu === 'color'}
                onToggle={() =>
                  setOpenMenu((prev) => (prev === 'color' ? null : 'color'))
                }
                options={COLOR_OPTIONS}
                selectedValue={selectedColor}
                prefixIcon={
                  <span className="inline-flex -space-x-1">
                    <span className="size-3 rounded-full bg-[#00548A] ring-1 ring-white" />
                    <span className="size-3 rounded-full bg-[#CC1D5A] ring-1 ring-white" />
                  </span>
                }
                onSelect={(val) => {
                  setSelectedColor(val)
                  setOpenMenu(null)
                }}
              />

              <FilterDropdown
                label={`Material${selectedMaterial !== 'All' ? `: ${selectedMaterial}` : ''}`}
                isActive={selectedMaterial !== 'All'}
                isOpen={openMenu === 'material'}
                onToggle={() =>
                  setOpenMenu((prev) =>
                    prev === 'material' ? null : 'material'
                  )
                }
                options={MATERIAL_OPTIONS}
                selectedValue={selectedMaterial}
                onSelect={(val) => {
                  setSelectedMaterial(val)
                  setOpenMenu(null)
                }}
              />

              <FilterDropdown
                label={`Sort by: ${SORT_OPTIONS.find((s) => s.value === sortBy)?.label ?? 'Newest'}`}
                isActive={sortBy !== 'newest'}
                isOpen={openMenu === 'sort'}
                onToggle={() =>
                  setOpenMenu((prev) => (prev === 'sort' ? null : 'sort'))
                }
                options={SORT_OPTIONS}
                selectedValue={sortBy}
                accent="navy"
                onSelect={(val) => {
                  setSortBy(val)
                  setOpenMenu(null)
                }}
              />
            </div>

            <button
              type="button"
              onClick={clearAllFilters}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold text-[#CC1D5A] transition-colors hover:bg-[#FDF0F4]"
            >
              <RotateCcw className="size-3.5" />
              <span>Clear All</span>
            </button>
          </div>
        </div>
      </section>

      {/* Product Grid Section (2-Col App Grid on Mobile, 4-Col Grid on Desktop) */}
      <section className="w-full px-4 pt-5 pb-16 sm:px-6 lg:px-8">
        <div className="mb-4 flex flex-col justify-between gap-2 text-xs sm:mb-5 sm:flex-row sm:items-center">
          <p className="text-[#645C60]">
            Showing{' '}
            <span className="font-bold text-[#231F20]">
              {filteredProducts.length}
            </span>{' '}
            of{' '}
            <span className="font-bold text-[#231F20]">{PRODUCTS.length}</span>{' '}
            silhouettes
          </p>

          <p className="inline-flex items-center gap-1.5 font-semibold text-[#CC1D5A]">
            <Truck className="size-4" />
            <span>Free express shipping on orders $150+</span>
          </p>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-black/[0.06] bg-white py-16 text-center">
            <p className="font-display text-xl font-bold text-[#231F20]">
              No matching silhouettes found
            </p>
            <p className="mt-1.5 text-sm text-[#645C60]">
              Try resetting one or more filters to view all available footwear.
            </p>
            <button
              type="button"
              onClick={clearAllFilters}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#CC1D5A] px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#00548A]"
            >
              <RotateCcw className="size-3.5" />
              Reset All Filters
            </button>
          </div>
        ) : (
          <MotionSection
            key={`${activeCategory}-${effectiveStyle}-${selectedSize}-${selectedPrice}-${selectedColor}-${selectedMaterial}-${sortBy}`}
            staggerChildren={0.07}
            className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-5"
          >
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </MotionSection>
        )}
      </section>

      {/* Mobile Native-App Filter & Sort Bottom Sheet */}
      <AnimatePresence>
        {isMobileSheetOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileSheetOpen(false)}
              className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs md:hidden"
            />

            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
              data-lenis-prevent
              className="fixed inset-x-0 bottom-0 z-50 max-h-[84vh] overflow-y-auto rounded-t-3xl bg-white p-5 pb-8 shadow-2xl md:hidden"
            >
              <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-black/15" />

              <div className="flex items-center justify-between border-b border-black/[0.06] pb-3">
                <h2 className="font-display text-lg font-bold text-[#231F20]">
                  Filter &amp; Sort
                </h2>
                <button
                  type="button"
                  onClick={() => setIsMobileSheetOpen(false)}
                  aria-label="Close filters"
                  className="inline-flex size-8 items-center justify-center rounded-full bg-[#F3ECEF] text-[#231F20]"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="mt-4 space-y-5 text-xs">
                {/* Sort */}
                <div>
                  <p className="font-bold tracking-wider text-[#231F20] uppercase">
                    Sort By
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {SORT_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setSortBy(opt.value)}
                        className={cn(
                          'rounded-full px-3.5 py-2 font-semibold',
                          sortBy === opt.value
                            ? 'bg-[#00548A] text-white'
                            : 'bg-[#FAF8F9] text-[#231F20]'
                        )}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color */}
                <div>
                  <p className="font-bold tracking-wider text-[#231F20] uppercase">
                    Colorway
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {COLOR_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setSelectedColor(opt.value)}
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-semibold',
                          selectedColor === opt.value
                            ? 'bg-[#CC1D5A] text-white'
                            : 'bg-[#FAF8F9] text-[#231F20]'
                        )}
                      >
                        {opt.hex && (
                          <span
                            className="size-3 rounded-full border border-white/40"
                            style={{ backgroundColor: opt.hex }}
                          />
                        )}
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Size */}
                <div>
                  <p className="font-bold tracking-wider text-[#231F20] uppercase">
                    Size
                  </p>
                  <div className="mt-2 grid grid-cols-4 gap-1.5">
                    {SIZE_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setSelectedSize(opt.value)}
                        className={cn(
                          'rounded-xl py-2 font-semibold',
                          selectedSize === opt.value
                            ? 'bg-[#231F20] text-white'
                            : 'bg-[#FAF8F9] text-[#231F20]'
                        )}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Material & Price */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="font-bold tracking-wider text-[#231F20] uppercase">
                      Material
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {MATERIAL_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setSelectedMaterial(opt.value)}
                          className={cn(
                            'rounded-full px-3 py-1.5 font-semibold',
                            selectedMaterial === opt.value
                              ? 'bg-[#CC1D5A] text-white'
                              : 'bg-[#FAF8F9] text-[#231F20]'
                          )}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="font-bold tracking-wider text-[#231F20] uppercase">
                      Price
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {PRICE_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setSelectedPrice(opt.value)}
                          className={cn(
                            'rounded-full px-3 py-1.5 font-semibold',
                            selectedPrice === opt.value
                              ? 'bg-[#00548A] text-white'
                              : 'bg-[#FAF8F9] text-[#231F20]'
                          )}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-black/[0.06] pt-4">
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="rounded-full border border-black/10 px-5 py-3 text-xs font-semibold text-[#231F20]"
                >
                  Reset
                </button>
                <button
                  type="button"
                  onClick={() => setIsMobileSheetOpen(false)}
                  className="flex-1 rounded-full bg-[#CC1D5A] py-3 text-xs font-semibold text-white shadow-md"
                >
                  Show {filteredProducts.length} Results
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
