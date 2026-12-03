import { motion, type Variants } from 'framer-motion'
import { EDITORIAL_EASE } from '@/components/animations/variants'
import { cn } from '@/lib/utils'

interface RevealTextProps {
  lines: string[]
  className?: string
  lineClassName?: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div'
  delay?: number
  stagger?: number
  duration?: number
  inView?: boolean
}

const lineVariants: Variants = {
  hidden: { y: '105%', opacity: 0 },
  visible: (custom: { delay: number; duration: number }) => ({
    y: '0%',
    opacity: 1,
    transition: {
      duration: custom.duration,
      delay: custom.delay,
      ease: EDITORIAL_EASE,
    },
  }),
}

/**
 * Masked slow editorial text reveal.
 * Observes the outer un-transformed wrapper when inView=true so lines
 * always reveal reliably without IntersectionObserver offset issues.
 */
export function RevealText({
  lines,
  className,
  lineClassName,
  as = 'h2',
  delay = 0.08,
  stagger = 0.12,
  duration = 1.0,
  inView = false,
}: RevealTextProps) {
  const MotionTag = motion[as]

  return (
    <MotionTag
      className={cn(className)}
      initial="hidden"
      {...(inView
        ? {
            whileInView: 'visible',
            viewport: { once: true, amount: 0.15 },
          }
        : {
            animate: 'visible',
          })}
    >
      {lines.map((line, index) => (
        <span key={`${line}-${index}`} className="block overflow-hidden py-0.5">
          <motion.span
            className={cn('block will-change-transform', lineClassName)}
            variants={lineVariants}
            custom={{ delay: delay + index * stagger, duration }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  )
}
