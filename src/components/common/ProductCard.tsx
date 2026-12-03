import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import type { Product } from '@/types/store'
import { useStore } from '@/context/store-context'
import { itemVariants } from '@/components/animations/variants'
import { RevealImage } from '@/components/animations/RevealImage'
import { cn } from '@/lib/utils'

interface ProductCardProps {
  product: Product
  className?: string
}

export function ProductCard({ product, className }: ProductCardProps) {
  const { toggleWishlist, isWishlisted } = useStore()
  const [activeColorIndex, setActiveColorIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)

  const wishlisted = isWishlisted(product.id)
  const displayImage =
    isHovered && product.hoverImage ? product.hoverImage : product.image

  return (
    <motion.article
      variants={itemVariants}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-2xl bg-white p-2 shadow-[0_6px_28px_-14px_rgba(35,31,32,0.14)] ring-1 ring-black/[0.06] transition-shadow duration-500 hover:shadow-[0_18px_40px_-16px_rgba(204,29,90,0.18)] sm:p-3',
        className
      )}
    >
      {/* Image Canvas */}
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#F4EEF0]">
        <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105">
          <RevealImage
            src={displayImage}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Top Badges */}
        <div className="pointer-events-none absolute inset-x-2 top-2 flex items-start justify-between sm:inset-x-3 sm:top-3">
          {product.badge ? (
            <span className="rounded-full bg-white/92 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-[#231F20] shadow-xs backdrop-blur-md sm:px-3 sm:py-1 sm:text-[11px]">
              {product.badge}
            </span>
          ) : (
            <span />
          )}

          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            className={cn(
              'pointer-events-auto inline-flex size-8 items-center justify-center rounded-full backdrop-blur-md transition-all duration-300 active:scale-90 sm:size-9',
              wishlisted
                ? 'bg-[#CC1D5A] text-white shadow-sm'
                : 'bg-white/85 text-[#231F20] hover:bg-white hover:text-[#CC1D5A]'
            )}
          >
            <Heart className={cn('size-3.5 sm:size-4', wishlisted && 'fill-current')} />
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="flex flex-1 flex-col justify-between px-1 pt-2.5 pb-1 sm:px-1.5 sm:pt-3.5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-semibold tracking-[0.14em] text-[#00548A] uppercase sm:text-[11px]">
              {product.category === 'mens'
                ? "Men's"
                : product.category === 'womens'
                  ? "Women's"
                  : "Kids'"}
            </span>

            {/* Color Dots */}
            <div className="flex items-center gap-1 sm:gap-1.5">
              {product.colors.map((color, index) => (
                <button
                  key={color.name}
                  type="button"
                  title={color.name}
                  aria-label={`Select color ${color.name}`}
                  onClick={() => setActiveColorIndex(index)}
                  className={cn(
                    'size-3 rounded-full border transition-transform duration-200 sm:size-3.5',
                    activeColorIndex === index
                      ? 'scale-115 border-[#231F20] ring-2 ring-[#CC1D5A]/25'
                      : 'border-black/15 hover:scale-110'
                  )}
                  style={{ backgroundColor: color.hex }}
                />
              ))}
            </div>
          </div>

          <h3 className="mt-1 truncate font-display text-sm font-semibold text-[#231F20] transition-colors group-hover:text-[#CC1D5A] sm:mt-1.5 sm:text-lg">
            {product.name}
          </h3>
          <p className="mt-0.5 line-clamp-1 text-[11px] text-[#645C60] sm:text-xs">
            {product.subtitle}
          </p>
        </div>

        <div className="mt-2.5 flex items-baseline gap-2 border-t border-black/[0.05] pt-2 sm:mt-3 sm:pt-2.5">
          <span className="text-sm font-bold text-[#231F20] sm:text-base">
            ${product.price}
          </span>
          {product.originalPrice && (
            <span className="text-[11px] text-[#645C60] line-through sm:text-xs">
              ${product.originalPrice}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  )
}
