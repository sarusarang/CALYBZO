import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollPosition } from '@/hooks/useScrollPosition'
import { EDITORIAL_EASE } from '@/components/animations/variants'

const WHATSAPP_URL =
  'https://wa.me/918891627979?text=Hi%20CALYBZO%2C%20I%20would%20like%20to%20inquire%20about%20your%20footwear.'

/**
 * Animated floating WhatsApp quick-chat button that appears smoothly
 * once the user scrolls past the hero banner.
 */
export function WhatsAppFloat() {
  const [isHovered, setIsHovered] = useState(false)
  const isPastHero = useScrollPosition(420)

  return (
    <AnimatePresence>
      {isPastHero && (
        <motion.div
          initial={{ opacity: 0, scale: 0.75, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.75, y: 20 }}
          transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
          className="fixed right-4 bottom-[86px] z-40 flex items-center gap-2.5 lg:right-7 lg:bottom-7"
        >
          {/* Smooth Hover Label Pill (Desktop) */}
          <AnimatePresence>
            {isHovered && (
              <motion.span
                initial={{ opacity: 0, x: 12, scale: 0.94 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 8, scale: 0.94 }}
                transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                className="hidden rounded-full bg-[#231F20] px-4 py-2 text-xs font-semibold text-white shadow-lg ring-1 ring-white/15 lg:inline-flex"
              >
                Chat on WhatsApp
              </motion.span>
            )}
          </AnimatePresence>

          <div className="relative flex items-center justify-center">
            {/* Soft Ambient Pulse Ring */}
            <motion.span
              aria-hidden="true"
              animate={{ scale: [1, 1.45], opacity: [0.45, 0] }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                ease: 'easeOut',
              }}
              className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]"
            />

            <motion.a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Chat with CALYBZO on WhatsApp"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              whileHover={{ scale: 1.08, y: -2 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 360, damping: 22 }}
              className="relative inline-flex size-13 items-center justify-center rounded-full bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white shadow-[0_14px_32px_-8px_rgba(37,211,102,0.65)] ring-2 ring-white/90 sm:size-14"
            >
              <svg
                viewBox="0 0 32 32"
                className="size-6.5 fill-current sm:size-7"
                aria-hidden="true"
              >
                <path d="M16.01 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.1 28.8l6.58-1.72a12.75 12.75 0 0 0 6.33 1.68h.01c7.06 0 12.79-5.73 12.79-12.8S23.08 3.2 16.01 3.2zm7.46 18.18c-.31.88-1.82 1.68-2.52 1.78-.64.1-1.45.14-2.34-.15-.54-.17-1.23-.4-2.12-.79-3.73-1.61-6.17-5.37-6.36-5.62-.19-.25-1.52-2.02-1.52-3.85 0-1.83.96-2.73 1.3-3.1.34-.37.74-.46.99-.46.25 0 .49.01.71.01.23 0 .54-.09.84.64.31.75 1.05 2.57 1.14 2.76.09.19.16.4.03.65-.12.25-.19.4-.37.62-.19.22-.39.48-.56.65-.19.19-.38.39-.16.76.22.37.97 1.6 2.09 2.59 1.44 1.28 2.65 1.68 3.02 1.87.37.19.59.16.81-.09.22-.25.93-1.08 1.18-1.45.25-.37.49-.31.84-.19.34.12 2.18 1.03 2.55 1.22.37.19.62.28.71.43.09.15.09.88-.22 1.76z" />
              </svg>
            </motion.a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
