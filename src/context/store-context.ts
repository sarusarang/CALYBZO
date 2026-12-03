import { createContext, useContext } from 'react'
import type { FootwearCategory } from '@/types/store'

export type FootwearFilter = 'all' | FootwearCategory

export interface StoreContextValue {
  wishlist: string[]
  isSearchOpen: boolean
  toastMessage: string | null
  activeCategory: FootwearFilter
  setActiveCategory: (category: FootwearFilter) => void
  jumpToFootwear: (category?: FootwearFilter) => void
  openSearch: () => void
  closeSearch: () => void
  toggleWishlist: (productId: string) => void
  isWishlisted: (productId: string) => boolean
}

export const StoreContext = createContext<StoreContextValue | undefined>(
  undefined
)

export function useStore(): StoreContextValue {
  const context = useContext(StoreContext)
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider')
  }
  return context
}
