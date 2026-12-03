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
        title="CALYBZO — Honouring Your Dignity | Modern Sneakers & Footwear"
        description="Explore CALYBZO signature footwear for Women's, Men's, and Kids'. Hand-finished leather court sneakers and breathable runners engineered for daily poise."
        path="/"
        image="/images/hero-1.jpg"
        imageAlt="CALYBZO crimson and ocean navy leather court sneakers"
      />
      <HeroSection />
      <StyleShowcaseSection />
      <FeaturedFootwear />
      <CtaBannerSection />
      <WhatsAppFloat />
    </>
  )
}
