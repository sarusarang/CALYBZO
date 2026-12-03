import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { BrandLogo } from '@/components/common/BrandLogo'
import { MotionFade } from '@/components/animations/MotionSection'
import { EDITORIAL_EASE } from '@/components/animations/variants'
import { cn } from '@/lib/utils'

interface FooterColumn {
  title: string
  links: { label: string; to: string }[]
}

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: 'Categories',
    links: [
      { label: 'Home', to: '/' },
      { label: 'Women', to: '/shop/womens' },
      { label: 'Men', to: '/shop/mens' },
      { label: 'Kids', to: '/shop/kids' },
      { label: 'All Footwear', to: '/shop' },
    ],
  },
  {
    title: 'Footwear Styles',
    links: [
      { label: 'Court Sneakers', to: '/shop?style=court' },
      { label: 'Everyday Runners', to: '/shop?style=runners' },
      { label: 'Platform Styles', to: '/shop/womens?style=platforms' },
      { label: 'Kids Easy-Straps', to: '/shop/kids?style=straps' },
    ],
  },
  {
    title: 'Customer Care',
    links: [
      { label: 'Shop All', to: '/shop' },
      { label: 'Free Shipping $150+', to: '/shop' },
      { label: 'Size & Fit', to: '/shop' },
      { label: 'Featured Drops', to: '/' },
    ],
  },
]

const SOCIAL_LINKS: { label: string; href: string; icon: ReactNode }[] = [
  {
    label: 'Twitter',
    href: 'https://twitter.com',
    icon: (
      <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    href: 'https://facebook.com',
    icon: (
      <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
        <path d="M13.5 22v-8.25h2.77l.415-3.22H13.5V8.47c0-.932.259-1.567 1.595-1.567H16.8V4.02c-.295-.04-1.307-.127-2.484-.127-2.458 0-4.14 1.5-4.14 4.256v2.38H7.39v3.22h2.786V22h3.324z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com',
    icon: (
      <svg viewBox="0 0 24 24" className="size-4 fill-none stroke-current" strokeWidth="2" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com',
    icon: (
      <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
      </svg>
    ),
  },
]

export function Footer() {
  const [openMobileGroup, setOpenMobileGroup] = useState<string>('Categories')

  return (
    <footer className="relative overflow-hidden bg-[#181316] pt-12 pb-24 text-white sm:pt-14 lg:pb-6">
      {/* Subtle Brand Ambient Glows */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 size-80 rounded-full blur-3xl"
        style={{ background: 'rgba(204, 29, 90, 0.12)' }}
      />
      <div
        className="pointer-events-none absolute right-0 -bottom-20 size-80 rounded-full blur-3xl"
        style={{ background: 'rgba(0, 84, 138, 0.14)' }}
      />

      {/* Subtle Watermark Ring Motif */}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 220"
        className="pointer-events-none absolute -right-10 -bottom-12 size-64 text-white/[0.04] sm:size-76"
        fill="none"
      >
        <path
          d="M175 110C175 145.899 145.899 175 110 175C74.1015 175 45 145.899 45 110C45 74.1015 74.1015 45 110 45"
          stroke="currentColor"
          strokeWidth="26"
          strokeLinecap="round"
        />
        <circle
          cx="110"
          cy="110"
          r="26"
          stroke="currentColor"
          strokeWidth="20"
        />
      </svg>

      <div className="relative mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <MotionFade className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Brand Logo + Statement */}
          <div className="lg:col-span-5">
            <BrandLogo size="lg" overDark />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">
              We craft expressive, high-comfort everyday footwear across Women&apos;s, Men&apos;s, and Kids&apos; — honouring your dignity in every stride.
            </p>
          </div>

          {/* Right: 3 Columns on sm+, App-Like Tap Accordions on Mobile */}
          <div className="lg:col-span-7 lg:pl-8">
            <div className="hidden grid-cols-3 gap-8 sm:grid">
              {FOOTER_COLUMNS.map((col) => (
                <div key={col.title}>
                  <h3 className="font-display text-sm font-bold tracking-wide text-white">
                    {col.title}
                  </h3>
                  <ul className="mt-3.5 space-y-2 text-sm text-white/65">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          to={link.to}
                          className="transition-colors duration-200 hover:text-white"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Mobile App-Style Accordion Groups */}
            <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.03] sm:hidden">
              {FOOTER_COLUMNS.map((col) => {
                const isOpen = openMobileGroup === col.title
                return (
                  <div key={col.title} className="px-4 py-3.5">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenMobileGroup((prev) =>
                          prev === col.title ? '' : col.title
                        )
                      }
                      className="flex w-full items-center justify-between text-left"
                    >
                      <span className="font-display text-sm font-bold text-white">
                        {col.title}
                      </span>
                      <ChevronDown
                        className={cn(
                          'size-4 text-white/60 transition-transform duration-300',
                          isOpen && 'rotate-180 text-[#CC1D5A]'
                        )}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                          className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 overflow-hidden text-xs text-white/70"
                        >
                          {col.links.map((link) => (
                            <li key={link.label}>
                              <Link
                                to={link.to}
                                className="block py-1 active:text-[#CC1D5A]"
                              >
                                {link.label}
                              </Link>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </div>
        </MotionFade>

        {/* Compact Bottom Copyright & Social Media Icons */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
          <p className="text-xs text-white/55">
            © {new Date().getFullYear()} Copyright by CALYBZO. All Rights Reserved.
          </p>

          <div className="flex items-center gap-2.5">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                title={social.label}
                className="inline-flex size-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.06] text-white/75 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#CC1D5A] hover:bg-[#CC1D5A] hover:text-white"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
