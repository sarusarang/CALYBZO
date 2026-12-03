export type FootwearCategory = 'mens' | 'womens' | 'kids'
export type FootwearFilter = 'all' | FootwearCategory

export interface Product {
  id: string
  name: string
  subtitle: string
  category: FootwearCategory
  price: number
  badge?: string
  image: string
}

export interface HeroSlide {
  id: string
  eyebrow: string
  headlineLines: string[]
  ctaLabel: string
  ctaCategory: FootwearFilter
  secondaryLabel: string
  secondaryCategory: FootwearFilter
  image: string
  imageAlt: string
}

export interface CategoryHighlight {
  id: FootwearCategory
  title: string
  tagline: string
  image: string
  accentColor: string
  badge: string
}
