import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { PRODUCTS } from '@/data/products'
import { smoothScrollTo } from '@/hooks/useLenis'
import {
  StoreContext,
  type FootwearFilter,
  type StoreContextValue,
} from '@/context/store-context'

export function StoreProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const [wishlist, setWishlist] = useState<string[]>([PRODUCTS[1].id])
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const [activeCategory, setActiveCategory] = useState<FootwearFilter>('all')

  const triggerToast = useCallback((message: string) => {
    setToastMessage(message)
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev))
    }, 2600)
  }, [])

  const jumpToFootwear = useCallback(
    (category: FootwearFilter = 'all') => {
      setActiveCategory(category)

      if (pathname !== '/') {
        navigate('/')
        window.setTimeout(() => {
          smoothScrollTo('#featured-footwear', -84)
        }, 80)
        return
      }

      smoothScrollTo('#featured-footwear', -84)
    },
    [navigate, pathname]
  )

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId)
        triggerToast(
          exists ? 'Removed from your wishlist' : 'Saved to your wishlist'
        )
        return exists
          ? prev.filter((id) => id !== productId)
          : [...prev, productId]
      })
    },
    [triggerToast]
  )

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  )

  const value = useMemo<StoreContextValue>(
    () => ({
      wishlist,
      isSearchOpen,
      toastMessage,
      activeCategory,
      setActiveCategory,
      jumpToFootwear,
      openSearch: () => setIsSearchOpen(true),
      closeSearch: () => setIsSearchOpen(false),
      toggleWishlist,
      isWishlisted,
    }),
    [
      wishlist,
      isSearchOpen,
      toastMessage,
      activeCategory,
      jumpToFootwear,
      toggleWishlist,
      isWishlisted,
    ]
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}
