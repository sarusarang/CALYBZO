import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { RevealImage } from '@/components/animations/RevealImage'
import { MotionFade, MotionSection } from '@/components/animations/MotionSection'
import { EDITORIAL_EASE, itemVariants } from '@/components/animations/variants'
import { useStore, type FootwearFilter } from '@/context/store-context'
import { cn } from '@/lib/utils'

interface ShowcaseCardData {
  id: string
  category: FootwearFilter
  division: string
  headline: string
  ctaLabel: string
  image: string
  dotColor: string
  hoverButtonBg: string
}

const SHOWCASE_CARDS: ShowcaseCardData[] = [
  {
    id: 'womens-comfort',
    category: 'womens',
    division: "Women's",
    headline:
      'Footwear That Moves With You, Comfortable, Durable, And Always In Style.',
    ctaLabel: 'Find Your Fit',
    image: '/1200%20%C3%97%201600%20px%20ladies-04.jpg.jpeg',
    dotColor: '#CC1D5A',
    hoverButtonBg: 'group-hover:bg-[#CC1D5A]',
  },
  {
    id: 'mens-fresh',
    category: 'mens',
    division: "Men's",
    headline:
      'Fresh Drops. Iconic Silhouettes. Sneakers That Speak Before You Do.',
    ctaLabel: 'Get Your Pair',
    image: '/images/cat-mens.jpg',
    dotColor: '#00548A',
    hoverButtonBg: 'group-hover:bg-[#00548A]',
  },
  {
    id: 'kids-play',
    category: 'kids',
    division: "Kids'",
    headline:
      'Play-Ready Comfort. Featherlight Straps Built For Every Adventure.',
    ctaLabel: 'Shop Kids',
    image: '/images/cat-kids.jpg',
    dotColor: '#CC1D5A',
    hoverButtonBg: 'group-hover:bg-[#CC1D5A]',
  },
]

const MOBILE_CHIPS: { label: string; category: FootwearFilter }[] = [
  { label: 'All Footwear', category: 'all' },
  { label: "Women's", category: 'womens' },
  { label: "Men's", category: 'mens' },
  { label: "Kids'", category: 'kids' },
]

export function StyleShowcaseSection() {
  const railRef = useRef<HTMLDivElement>(null)
  const [activeCard, setActiveCard] = useState(0)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const { jumpToFootwear } = useStore()

  const handleRailScroll = () => {
    const el = railRef.current
    if (!el) return
    const cardWidth = el.scrollWidth / SHOWCASE_CARDS.length
    if (cardWidth > 0) {
      const idx = Math.round(el.scrollLeft / cardWidth)
      setActiveCard(Math.min(SHOWCASE_CARDS.length - 1, Math.max(0, idx)))
    }
  }

  return (
    <section className="relative bg-[#FAF8F9] py-10 sm:py-12 lg:py-14">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Top Title Row */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Curated Footwear"
            lines={['Built For Motion,', 'Styled With Dignity']}
            description="Discover expressive silhouettes across Women's, Men's, and Kids' — crafted in Calybzo's signature crimson and ocean navy."
          />

          <MotionFade delay={0.2} className="hidden md:block">
            <button
              type="button"
              onClick={() => jumpToFootwear('all')}
              className="group inline-flex items-center gap-2 rounded-full bg-[#CC1D5A] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_12px_26px_-10px_rgba(204,29,90,0.45)] transition-all duration-300 hover:bg-[#00548A]"
            >
              <span>Explore All Footwear</span>
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </MotionFade>
        </div>

        {/* Mobile Quick Division Chips */}
        <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar md:hidden">
          {MOBILE_CHIPS.map((chip, index) => (
            <button
              key={chip.label}
              type="button"
              onClick={() => jumpToFootwear(chip.category)}
              className={cn(
                'shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors',
                index === 0
                  ? 'bg-[#231F20] text-white'
                  : 'bg-white text-[#231F20] ring-1 ring-black/[0.08] active:bg-[#CC1D5A] active:text-white'
              )}
            >
              {chip.label}
            </button>
          ))}
        </div>

        {/* 3-Card Unified Showcase */}
        <MotionSection staggerChildren={0.14} className="mt-6 md:mt-7">
          <div
            ref={railRef}
            onScroll={handleRailScroll}
            className="-mx-4 flex gap-4 overflow-x-auto px-4 pb-2 no-scrollbar snap-x snap-mandatory md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0"
          >
            {SHOWCASE_CARDS.map((card) => {
              const isHovered = hoveredId === card.id

              return (
                <motion.article
                  key={card.id}
                  variants={itemVariants}
                  onMouseEnter={() => setHoveredId(card.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="group relative aspect-[3/4] w-[82vw] max-w-[360px] shrink-0 snap-center overflow-hidden rounded-2xl bg-[#231F20] shadow-[0_22px_50px_-24px_rgba(35,31,32,0.32)] transition-shadow duration-500 hover:shadow-[0_28px_60px_-20px_rgba(204,29,90,0.28)] md:w-auto md:max-w-none"
                >
                  <button
                    type="button"
                    onClick={() => jumpToFootwear(card.category)}
                    className="block h-full w-full text-left"
                  >
                    <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105">
                      <RevealImage
                        src={card.image}
                        alt={card.division}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <motion.div
                      animate={{ opacity: isHovered ? 0.95 : 0.78 }}
                      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                      className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/82"
                    />

                    <div className="absolute inset-x-5 top-5 flex items-center justify-between">
                      <span className="size-9" aria-hidden="true" />

                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1 text-[10px] font-bold tracking-[0.18em] text-[#231F20] uppercase shadow-xs backdrop-blur-md">
                        <span
                          className="size-1.5 rounded-full"
                          style={{ backgroundColor: card.dotColor }}
                        />
                        {card.division}
                      </span>

                      <motion.span
                        animate={{
                          opacity: isHovered ? 1 : 0,
                          scale: isHovered ? 1 : 0.82,
                          y: isHovered ? 0 : 4,
                        }}
                        transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                        className="inline-flex size-9 items-center justify-center rounded-full bg-white text-[#231F20] shadow-md"
                      >
                        <ArrowUpRight className="size-4" />
                      </motion.span>
                    </div>

                    <motion.div
                      animate={{ y: isHovered ? -6 : 0 }}
                      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                      className="absolute inset-x-5 bottom-5 sm:inset-x-7 sm:bottom-7"
                    >
                      <h3 className="text-lg leading-[1.28] font-semibold tracking-[-0.01em] text-white sm:text-[1.32rem]">
                        {card.headline}
                      </h3>

                      <span
                        className={cn(
                          'mt-4 inline-flex items-center gap-2 rounded-xl bg-[#231F20]/92 px-5 py-2.5 text-xs font-semibold text-white shadow-lg backdrop-blur-md transition-all duration-300 active:scale-[0.98] sm:text-[13px]',
                          card.hoverButtonBg
                        )}
                      >
                        <span>{card.ctaLabel}</span>
                        <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </motion.div>
                  </button>
                </motion.article>
              )
            })}
          </div>

          <div className="mt-3 flex items-center justify-center gap-1.5 md:hidden">
            {SHOWCASE_CARDS.map((card, index) => (
              <span
                key={card.id}
                className={cn(
                  'h-1.5 rounded-full transition-all duration-300',
                  activeCard === index
                    ? 'w-6 bg-[#CC1D5A]'
                    : 'w-1.5 bg-black/20'
                )}
              />
            ))}
          </div>
        </MotionSection>
      </div>
    </section>
  )
}
