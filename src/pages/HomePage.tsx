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
        image="/1920x1080%20px-01.jpg.jpeg"
        imageAlt="CALYBZO signature women's and men's modern footwear"
      />
      <HeroSection />
      <StyleShowcaseSection />
      <FeaturedFootwear />
      <CtaBannerSection />
      <WhatsAppFloat />
    </>
  )
}
