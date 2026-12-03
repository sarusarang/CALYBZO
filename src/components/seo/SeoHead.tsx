import { useEffect } from 'react'

interface SeoHeadProps {
  title: string
  description: string
  path?: string
  image?: string
  imageAlt?: string
  noIndex?: boolean
}

function upsertMeta(
  selector: string,
  attrName: 'name' | 'property',
  attrValue: string,
  content: string
) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attrName, attrValue)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]'
  )
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  link.setAttribute('href', href)
}

/**
 * Synchronizes document title, meta description, canonical URL,
 * Open Graph tags, and Twitter/X social sharing tags per route.
 */
export function SeoHead({
  title,
  description,
  path = '/',
  image = '/og-image.jpg',
  imageAlt = 'CALYBZO — Honouring Your Dignity logo',
  noIndex = false,
}: SeoHeadProps) {
  useEffect(() => {
    const origin =
      typeof window !== 'undefined' && window.location.origin
        ? window.location.origin
        : 'https://calybzo.com'
    const absoluteUrl = `${origin}${path.startsWith('/') ? path : `/${path}`}`
    const absoluteImage = image.startsWith('http')
      ? image
      : `${origin}${image.startsWith('/') ? image : `/${image}`}`

    document.title = title

    upsertMeta('meta[name="description"]', 'name', 'description', description)
    upsertMeta(
      'meta[name="robots"]',
      'name',
      'robots',
      noIndex ? 'noindex, nofollow' : 'index, follow'
    )
    upsertCanonical(absoluteUrl)

    // Open Graph
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title)
    upsertMeta(
      'meta[property="og:description"]',
      'property',
      'og:description',
      description
    )
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', absoluteUrl)
    upsertMeta(
      'meta[property="og:image"]',
      'property',
      'og:image',
      absoluteImage
    )
    upsertMeta(
      'meta[property="og:image:url"]',
      'property',
      'og:image:url',
      absoluteImage
    )
    upsertMeta(
      'meta[property="og:image:alt"]',
      'property',
      'og:image:alt',
      imageAlt
    )

    // Twitter / X
    upsertMeta('meta[name="twitter:url"]', 'name', 'twitter:url', absoluteUrl)
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title)
    upsertMeta(
      'meta[name="twitter:description"]',
      'name',
      'twitter:description',
      description
    )
    upsertMeta(
      'meta[name="twitter:image"]',
      'name',
      'twitter:image',
      absoluteImage
    )
    upsertMeta(
      'meta[name="twitter:image:alt"]',
      'name',
      'twitter:image:alt',
      imageAlt
    )
  }, [title, description, path, image, imageAlt, noIndex])

  return null
}
