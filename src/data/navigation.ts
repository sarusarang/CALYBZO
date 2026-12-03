import type { CategoryHighlight, FootwearFilter } from '@/types/store'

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

export const CATEGORY_HIGHLIGHTS: CategoryHighlight[] = [
  {
    id: 'womens',
    title: "Women's Footwear",
    tagline: 'Sculpted silhouettes engineered for effortless poise.',
    image: '/CB%20997.jpg.jpeg',
    accentColor: '#CC1D5A',
    badge: 'New Season',
  },
  {
    id: 'mens',
    title: "Men's Footwear",
    tagline: 'Architectural court lines & cushioned everyday craft.',
    image: '/CB%201501.jpg.jpeg',
    accentColor: '#00548A',
    badge: 'Bestsellers',
  },
  {
    id: 'kids',
    title: "Kids' Footwear",
    tagline: 'Lightweight flex, breathable support, play-ready grip.',
    image: '/CB%20221.jpg.jpeg',
    accentColor: '#CC1D5A',
    badge: 'Play-Ready',
  },
]
