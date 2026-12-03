import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { useLenis } from '@/hooks/useLenis'
import { useStore } from '@/context/store-context'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { SearchOverlay } from '@/components/layout/SearchOverlay'
import { MobileBottomNav } from '@/components/layout/MobileBottomNav'
import { MobileDrawer } from '@/components/layout/MobileDrawer'

export function MainLayout() {
  useLenis()
  const { toastMessage } = useStore()
  const [isBottomMenuOpen, setIsBottomMenuOpen] = useState(false)

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F9] text-[#231F20]">
      <Navbar />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />

      {/* Overlays & Drawers */}
      <SearchOverlay />
      <MobileDrawer
        isOpen={isBottomMenuOpen}
        onClose={() => setIsBottomMenuOpen(false)}
      />
      <MobileBottomNav onOpenMenu={() => setIsBottomMenuOpen(true)} />

      {/* Global Feedback Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            className="fixed bottom-24 left-4 z-50 flex items-center gap-2.5 rounded-full bg-[#231F20] px-5 py-3 text-xs font-semibold text-white shadow-xl lg:bottom-7 lg:left-7"
          >
            <CheckCircle2 className="size-4 text-[#CC1D5A]" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
