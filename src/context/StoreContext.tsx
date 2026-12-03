import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { PRODUCTS } from '@/data/products'
import { StoreContext, type StoreContextValue } from '@/context/store-context'

export function StoreProvider({ children }: { children: ReactNode }) {
  const [wishlist, setWishlist] = useState<string[]>([PRODUCTS[1].id])
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  const triggerToast = useCallback((message: string) => {
    setToastMessage(message)
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev))
    }, 2600)
  }, [])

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
      openSearch: () => setIsSearchOpen(true),
      closeSearch: () => setIsSearchOpen(false),
      toggleWishlist,
      isWishlisted,
    }),
    [wishlist, isSearchOpen, toastMessage, toggleWishlist, isWishlisted]
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}
