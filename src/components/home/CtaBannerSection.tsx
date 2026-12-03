import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { RevealText } from '@/components/animations/RevealText'
import { RevealImage } from '@/components/animations/RevealImage'
import { EDITORIAL_EASE } from '@/components/animations/variants'

export function CtaBannerSection() {
  return (
    <section className="relative bg-[#FAF8F9] pt-4 pb-5 sm:pt-6 sm:pb-7">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
          className="group relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-3xl bg-[#1A1518] px-6 py-14 text-center shadow-[0_24px_60px_-24px_rgba(35,31,32,0.38)] sm:min-h-[360px] sm:px-10 lg:min-h-[420px]"
        >
          {/* Background Editorial Sneaker Photo with Smooth Reveal */}
          <div className="absolute inset-0 transition-transform duration-900 ease-out group-hover:scale-105">
            <RevealImage
              src="/images/cat-mens.jpg"
              alt="Calybzo signature footwear"
              className="h-full w-full object-cover object-[center_64%]"
            />
          </div>

          {/* Neutral Atmospheric Readability Scrim */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/72 via-black/48 to-black/38" />

          {/* Centered Headline + Brand CTA */}
          <div className="relative z-10 mx-auto max-w-2xl">
            <RevealText
              as="h2"
              inView
              lines={[
                'Build Your Style With Confident',
                'Steps By Wearing Our Sneakers.',
              ]}
              className="font-display text-2xl leading-[1.14] font-bold tracking-tight text-white drop-shadow-md sm:text-4xl lg:text-[2.75rem]"
            />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.24, ease: EDITORIAL_EASE }}
              className="mt-6 flex justify-center sm:mt-7"
            >
              <Link
                to="/shop"
                className="group/btn inline-flex items-center gap-2 rounded-xl bg-[#CC1D5A] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(204,29,90,0.65)] transition-all duration-300 hover:bg-[#00548A] active:scale-[0.98]"
              >
                <span>Shop Now</span>
                <ArrowRight className="size-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
