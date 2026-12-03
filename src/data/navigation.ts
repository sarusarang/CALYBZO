import type { FootwearFilter } from '@/context/store-context'
import type { MegaMenuCategory } from '@/types/store'

export interface HomeNavItem {
  label: string
  target: 'top' | FootwearFilter
}

export const PRIMARY_NAV_ITEMS: HomeNavItem[] = [
  { label: 'Home', target: 'top' },
  { label: 'Women', target: 'womens' },
  { label: 'Men', target: 'mens' },
  { label: 'Kids', target: 'kids' },
]

export const SHOP_MEGA_CATEGORIES: MegaMenuCategory[] = [
  {
    id: 'womens',
    title: "Women's Footwear",
    tagline: 'Sculpted silhouettes engineered for effortless poise.',
    href: '/#featured-footwear',
    image: '/1200%20%C3%97%201600%20px%20ladies-01.jpg.jpeg',
    accentColor: '#CC1D5A',
    badge: 'New Season',
    subLinks: [
      { label: 'Sculpted Runners', href: '/#featured-footwear' },
      { label: 'Court Essentials', href: '/#featured-footwear' },
      { label: 'Elevated Platforms', href: '/#featured-footwear' },
    ],
  },
  {
    id: 'mens',
    title: "Men's Footwear",
    tagline: 'Architectural court lines & cushioned everyday craft.',
    href: '/#featured-footwear',
    image: '/images/cat-mens.jpg',
    accentColor: '#00548A',
    badge: 'Bestsellers',
    subLinks: [
      { label: 'Heritage Court', href: '/#featured-footwear' },
      { label: 'Velocity Runners', href: '/#featured-footwear' },
    ],
  },
  {
    id: 'kids',
    title: "Kids' Footwear",
    tagline: 'Lightweight flex, breathable support, play-ready grip.',
    href: '/#featured-footwear',
    image: '/images/cat-kids.jpg',
    accentColor: '#CC1D5A',
    badge: 'Play-Ready',
    subLinks: [
      { label: 'Easy-Strap Classics', href: '/#featured-footwear' },
      { label: 'Active Playground', href: '/#featured-footwear' },
      { label: 'First Steps (Toddler)', href: '/#featured-footwear' },
    ],
  },
]
