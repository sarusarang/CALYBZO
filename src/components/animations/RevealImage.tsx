import { motion } from 'framer-motion'
import { EDITORIAL_EASE } from '@/components/animations/variants'
import { cn } from '@/lib/utils'

interface RevealImageProps {
  src: string
  alt: string
  className?: string
  wrapperClassName?: string
  delay?: number
  duration?: number
  inView?: boolean
  loading?: 'lazy' | 'eager'
}

/**
 * Smooth slow editorial image reveal combining soft clip-path unmasking
 * with gentle scale settling.
 */
export function RevealImage({
  src,
  alt,
  className,
  wrapperClassName,
  delay = 0.05,
  duration = 1.15,
  inView = true,
  loading = 'lazy',
}: RevealImageProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        clipPath: 'inset(10% 0% 10% 0%)',
      }}
      {...(inView
        ? {
            whileInView: {
              opacity: 1,
              clipPath: 'inset(0% 0% 0% 0%)',
            },
            viewport: { once: true, amount: 0.1 },
          }
        : {
            animate: {
              opacity: 1,
              clipPath: 'inset(0% 0% 0% 0%)',
            },
          })}
      transition={{ duration, delay, ease: EDITORIAL_EASE }}
      className={cn('h-full w-full overflow-hidden', wrapperClassName)}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={loading}
        initial={{ scale: 1.14 }}
        {...(inView
          ? {
              whileInView: { scale: 1 },
              viewport: { once: true, amount: 0.1 },
            }
          : {
              animate: { scale: 1 },
            })}
        transition={{ duration: duration + 0.25, delay, ease: EDITORIAL_EASE }}
        className={cn('h-full w-full object-cover', className)}
      />
    </motion.div>
  )
}
