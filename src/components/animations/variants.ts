import type { Variants } from 'framer-motion'

export const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.95,
      ease: EDITORIAL_EASE,
    },
  },
}
