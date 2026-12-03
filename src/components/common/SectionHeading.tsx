import { MotionFade } from '@/components/animations/MotionSection'
import { RevealText } from '@/components/animations/RevealText'
import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  eyebrow: string
  lines: string[]
  description?: string
  align?: 'left' | 'center'
  tone?: 'dark' | 'light'
  className?: string
}

export function SectionHeading({
  eyebrow,
  lines,
  description,
  align = 'left',
  tone = 'dark',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left',
        className
      )}
    >
      <MotionFade y={16} duration={0.8}>
        <span
          className={cn(
            'inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] uppercase',
            tone === 'light'
              ? 'bg-white/10 text-white/90 ring-1 ring-white/20'
              : 'bg-[#CC1D5A]/10 text-[#CC1D5A] ring-1 ring-[#CC1D5A]/20'
          )}
        >
          <span
            className={cn(
              'size-1.5 rounded-full',
              tone === 'light' ? 'bg-[#CC1D5A]' : 'bg-[#00548A]'
            )}
          />
          {eyebrow}
        </span>
      </MotionFade>

      <RevealText
        as="h2"
        lines={lines}
        inView
        delay={0.12}
        className={cn(
          'mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.85rem] lg:leading-[1.08]',
          tone === 'light' ? 'text-white' : 'text-[#231F20]'
        )}
      />

      {description && (
        <MotionFade delay={0.28} y={20} duration={0.95}>
          <p
            className={cn(
              'mt-4 text-base leading-relaxed sm:text-[17px]',
              tone === 'light' ? 'text-white/75' : 'text-[#645C60]'
            )}
          >
            {description}
          </p>
        </MotionFade>
      )}
    </div>
  )
}
