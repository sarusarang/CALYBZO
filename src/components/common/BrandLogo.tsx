import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg'
  overDark?: boolean
  className?: string
}

/**
 * Displays the official Calybzo logo image (public/logo-01.png) directly
 * with explicit dimensions and no surrounding bubble or duplicate text.
 */
export function BrandLogo({
  size = 'md',
  overDark = false,
  className,
}: BrandLogoProps) {
  const dimensions =
    size === 'sm'
      ? { width: 84, height: 46, cls: 'h-[46px] w-[84px]' }
      : size === 'lg'
        ? { width: 120, height: 66, cls: 'h-[66px] w-[120px]' }
        : { width: 102, height: 56, cls: 'h-[56px] w-[102px]' }

  return (
    <Link
      to="/"
      className={cn(
        'inline-flex shrink-0 items-center transition-all duration-500 hover:opacity-85 focus:outline-none',
        className
      )}
      aria-label="CALYBZO Home"
    >
      <img
        src="/logo-01.png"
        alt="CALYBZO"
        width={dimensions.width}
        height={dimensions.height}
        className={cn(
          'block object-cover object-center transition-all duration-500',
          overDark &&
            'brightness-110 drop-shadow-[0_0_12px_rgba(255,255,255,0.45)]',
          dimensions.cls
        )}
      />
    </Link>
  )
}
