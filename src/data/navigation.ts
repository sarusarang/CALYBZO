import type { MegaMenuCategory, NavItem } from '@/types/store'

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop', hasDropdown: true },
  { label: 'Women', href: '/shop/womens' },
  { label: 'Men', href: '/shop/mens' },
  { label: 'Kids', href: '/shop/kids' },
]

export const SHOP_MEGA_CATEGORIES: MegaMenuCategory[] = [
  {
    id: 'womens',
    title: "Women's Footwear",
    tagline: 'Sculpted silhouettes engineered for effortless poise.',
    href: '/shop/womens',
    image: '/images/cat-womens.jpg',
    accentColor: '#CC1D5A',
    badge: 'New Season',
    subLinks: [
      { label: 'Sculpted Runners', href: '/shop/womens?style=runners' },
      { label: 'Court Essentials', href: '/shop/womens?style=court' },
      { label: 'Elevated Platforms', href: '/shop/womens?style=platforms' },
    ],
  },
  {
    id: 'mens',
    title: "Men's Footwear",
    tagline: 'Architectural court lines & cushioned everyday craft.',
    href: '/shop/mens',
    image: '/images/cat-mens.jpg',
    accentColor: '#00548A',
    badge: 'Bestsellers',
    subLinks: [
      { label: 'Heritage Court', href: '/shop/mens?style=court' },
      { label: 'Velocity Runners', href: '/shop/mens?style=runners' },
    ],
  },
  {
    id: 'kids',
    title: "Kids' Footwear",
    tagline: 'Lightweight flex, breathable support, play-ready grip.',
    href: '/shop/kids',
    image: '/images/cat-kids.jpg',
    accentColor: '#CC1D5A',
    badge: 'Play-Ready',
    subLinks: [
      { label: 'Easy-Strap Classics', href: '/shop/kids?style=straps' },
      { label: 'Active Playground', href: '/shop/kids?style=runners' },
      { label: 'First Steps (Toddler)', href: '/shop/kids?style=toddler' },
    ],
  },
]

export const SHOP_QUICK_FILTERS = [
  { label: 'All Footwear', href: '/shop' },
  { label: "Women's Footwear", href: '/shop/womens' },
  { label: "Men's Footwear", href: '/shop/mens' },
  { label: "Kids' Footwear", href: '/shop/kids' },
]
