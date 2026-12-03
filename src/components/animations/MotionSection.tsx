import type { ReactNode } from 'react'
import { motion, type Variants } from 'framer-motion'
import { EDITORIAL_EASE } from '@/components/animations/variants'
import { cn } from '@/lib/utils'

interface MotionSectionProps {
  children: ReactNode
  className?: string
  delay?: number
  staggerChildren?: number
  amount?: number
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: (custom: { delay: number; staggerChildren: number }) => ({
    opacity: 1,
    transition: {
      delayChildren: custom.delay,
      staggerChildren: custom.staggerChildren,
    },
  }),
}

/**
 * Reusable scroll-triggered motion wrapper with slow staggered children.
 */
export function MotionSection({
  children,
  className,
  delay = 0.05,
  staggerChildren = 0.14,
  amount = 0.08,
}: MotionSectionProps) {
  return (
    <motion.div
      className={cn(className)}
      variants={containerVariants}
      custom={{ delay, staggerChildren }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
    >
      {children}
    </motion.div>
  )
}

interface MotionFadeProps {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  duration?: number
}

export function MotionFade({
  children,
  className,
  delay = 0.08,
  y = 22,
  duration = 0.9,
}: MotionFadeProps) {
  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration, delay, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  )
}
