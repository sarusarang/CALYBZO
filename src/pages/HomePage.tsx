import { HeroSection } from '@/components/home/HeroSection'
import { StyleShowcaseSection } from '@/components/home/StyleShowcaseSection'
import { FeaturedFootwear } from '@/components/home/FeaturedFootwear'
import { CtaBannerSection } from '@/components/home/CtaBannerSection'
import { WhatsAppFloat } from '@/components/common/WhatsAppFloat'
import { SeoHead } from '@/components/seo/SeoHead'

export function HomePage() {
  return (
    <>
      <SeoHead
        title="CALYBZO — Honouring Your Dignity | Modern Footwear"
        description="Explore CALYBZO Women's, Men's, and Kids' footwear — crafted for everyday comfort, poise, and enduring dignity."
        path="/"
        image="/og-image.jpg"
        imageAlt="CALYBZO — Honouring Your Dignity"
      />
      <HeroSection />
      <StyleShowcaseSection />
      <FeaturedFootwear />
      <CtaBannerSection />
      <WhatsAppFloat />
    </>
  )
}
