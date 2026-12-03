export type FootwearCategory = 'mens' | 'womens' | 'kids'

export interface Product {
  id: string
  slug: string
  name: string
  subtitle: string
  category: FootwearCategory
  subCategory: string
  material: 'Leather' | 'Knit Mesh' | 'Suede'
  price: number
  originalPrice?: number
  badge?: string
  colors: { name: string; hex: string }[]
  sizes: string[]
  image: string
  hoverImage?: string
}

export interface HeroSlide {
  id: string
  eyebrow: string
  headlineLines: string[]
  ctaLabel: string
  ctaTo: string
  secondaryLabel: string
  secondaryTo: string
  image: string
  imageAlt: string
}

export interface MegaMenuCategory {
  id: FootwearCategory
  title: string
  tagline: string
  href: string
  image: string
  accentColor: string
  badge: string
  subLinks: { label: string; href: string }[]
}

export interface NavItem {
  label: string
  href: string
  hasDropdown?: boolean
}
