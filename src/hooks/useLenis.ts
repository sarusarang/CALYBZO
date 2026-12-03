import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Lenis from 'lenis'

let activeLenis: Lenis | null = null

/**
 * Smoothly scrolls to a target selector or Y position using Lenis when available.
 */
export function smoothScrollTo(target: string | number, offset = -84) {
  if (activeLenis) {
    activeLenis.scrollTo(target, { offset, duration: 1.15 })
    return
  }

  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: 'smooth' })
    return
  }

  const element = document.querySelector(target)
  if (element) {
    const top = element.getBoundingClientRect().top + window.scrollY + offset
    window.scrollTo({ top, behavior: 'smooth' })
  }
}

/**
 * Initializes Lenis smooth scrolling across the application.
 */
export function useLenis() {
  const { pathname } = useLocation()

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (prefersReducedMotion) return

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.4,
    })

    activeLenis = lenis
    let rafId = 0

    function raf(time: number) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }

    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      if (activeLenis === lenis) {
        activeLenis = null
      }
    }
  }, [])

  useEffect(() => {
    if (activeLenis) {
      activeLenis.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname])
}
