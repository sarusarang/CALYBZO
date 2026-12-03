import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Pause, Play, ArrowRight } from 'lucide-react'
import { HERO_SLIDES } from '@/data/products'
import { useStore, type FootwearFilter } from '@/context/store-context'
import { RevealText } from '@/components/animations/RevealText'
import { EDITORIAL_EASE } from '@/components/animations/variants'

const SLIDE_INTERVAL_MS = 6500

function targetFromRoute(path: string): FootwearFilter {
  if (path.includes('womens')) return 'womens'
  if (path.includes('mens')) return 'mens'
  if (path.includes('kids')) return 'kids'
  return 'all'
}

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const { jumpToFootwear } = useStore()

  const currentSlide = HERO_SLIDES[activeIndex]

  useEffect(() => {
    if (isPaused) return
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length)
    }, SLIDE_INTERVAL_MS)
    return () => window.clearInterval(timer)
  }, [isPaused])

  return (
    <section
      aria-label="Featured Calybzo Footwear"
      className="relative flex min-h-[92svh] w-full items-center overflow-hidden bg-[#141416] pt-[74px] lg:min-h-[100svh]"
    >
      {/* Pure Studio Photography (No Color Overlays) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.05, ease: EDITORIAL_EASE }}
          className="absolute inset-0"
        >
          <motion.img
            src={currentSlide.image}
            alt={currentSlide.imageAlt}
            initial={{ scale: 1.06, opacity: 0.85 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.8, ease: EDITORIAL_EASE }}
            className="h-full w-full object-cover object-[72%_18%] sm:object-[68%_15%] lg:object-[center_14%]"
          />

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/70 via-black/25 to-transparent lg:hidden" />
        </motion.div>
      </AnimatePresence>

      {/* Main Content Container */}
      <div className="relative z-10 flex w-full flex-col justify-end px-5 pt-10 pb-16 sm:px-6 lg:-mt-12 lg:justify-center lg:px-10 lg:py-16">
        <div className="max-w-xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
            >
              <motion.span
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.05, ease: EDITORIAL_EASE }}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] text-[#FAF5F7] uppercase backdrop-blur-md"
              >
                <span className="size-1.5 rounded-full bg-[#CC1D5A]" />
                {currentSlide.eyebrow}
              </motion.span>

              <RevealText
                as="h1"
                lines={currentSlide.headlineLines}
                delay={0.14}
                stagger={0.13}
                duration={1.1}
                className="mt-5 font-display text-[2.65rem] leading-[1.02] font-bold tracking-[-0.02em] text-[#FAF5F7] sm:text-6xl lg:text-[4.65rem]"
              />

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.52, ease: EDITORIAL_EASE }}
                className="mt-8 flex flex-wrap items-center gap-3.5"
              >
                <button
                  type="button"
                  onClick={() => jumpToFootwear(targetFromRoute(currentSlide.ctaTo))}
                  className="group inline-flex items-center gap-2.5 rounded-2xl bg-[#CC1D5A] px-8 py-3.5 text-sm font-semibold text-white shadow-[0_14px_34px_-12px_rgba(204,29,90,0.55)] transition-all duration-300 hover:bg-[#00548A] active:scale-[0.98]"
                >
                  <span>{currentSlide.ctaLabel}</span>
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    jumpToFootwear(targetFromRoute(currentSlide.secondaryTo))
                  }
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-all duration-300 hover:border-[#00548A] hover:bg-[#00548A]/80"
                >
                  {currentSlide.secondaryLabel}
                </button>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Mobile Quick Category Pills */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.72, ease: EDITORIAL_EASE }}
            className="mt-8 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar lg:hidden"
          >
            {(
              [
                { label: "Women's", target: 'womens' },
                { label: "Men's", target: 'mens' },
                { label: "Kids'", target: 'kids' },
                { label: 'All Footwear', target: 'all' },
              ] as const
            ).map((pill) => (
              <button
                key={pill.label}
                type="button"
                onClick={() => jumpToFootwear(pill.target)}
                className="shrink-0 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-md active:bg-[#CC1D5A]"
              >
                {pill.label}
              </button>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar: Slide Dots + Radial Pause/Play */}
      <div className="pointer-events-none absolute inset-x-0 bottom-6 z-20 flex w-full items-center justify-between px-5 sm:px-6 lg:px-10">
        <div className="pointer-events-auto flex items-center gap-2">
          {HERO_SLIDES.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Go to slide ${index + 1}`}
              className="group py-2 focus:outline-none"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-500 ${
                  index === activeIndex
                    ? 'w-8 bg-[#CC1D5A]'
                    : 'w-2.5 bg-white/35 group-hover:bg-white/65'
                }`}
              />
            </button>
          ))}
        </div>

        <div className="pointer-events-auto flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
            className="relative inline-flex size-10 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-md transition-transform hover:scale-105"
          >
            <svg className="absolute inset-0 size-10 -rotate-90" viewBox="0 0 40 40">
              <circle
                cx="20"
                cy="20"
                r="17"
                fill="none"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="2"
              />
              {!isPaused && (
                <motion.circle
                  key={`${activeIndex}-${isPaused}`}
                  cx="20"
                  cy="20"
                  r="17"
                  fill="none"
                  stroke="#CC1D5A"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray={106.8}
                  initial={{ strokeDashoffset: 106.8 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: SLIDE_INTERVAL_MS / 1000, ease: 'linear' }}
                />
              )}
            </svg>
            {isPaused ? (
              <Play className="size-3.5 fill-current" />
            ) : (
              <Pause className="size-3.5" />
            )}
          </button>
        </div>
      </div>
    </section>
  )
}
