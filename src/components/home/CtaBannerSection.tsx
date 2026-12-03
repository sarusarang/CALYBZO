import { motion } from 'framer-motion'
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react'
import { RevealText } from '@/components/animations/RevealText'
import { RevealImage } from '@/components/animations/RevealImage'
import { MotionFade, MotionSection } from '@/components/animations/MotionSection'
import { EDITORIAL_EASE, itemVariants } from '@/components/animations/variants'

const CONTACT_ITEMS = [
  {
    id: 'address',
    icon: MapPin,
    label: 'Address',
    value:
      'Building No. 12/303-D, D1, Kolathara Chungam Kodinattumukku Road, Olavanna, Kozhikode, Kerala – 673025',
    href: undefined,
  },
  {
    id: 'phone',
    icon: Phone,
    label: 'Phone',
    value: '+91 88916 27979',
    href: 'tel:+918891627979',
  },
  {
    id: 'email',
    icon: Mail,
    label: 'Email',
    value: 'hello@calybzo.com',
    href: 'mailto:hello@calybzo.com',
  },
]

export function CtaBannerSection() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-20 bg-[#FAF8F9] pt-4 pb-5 sm:pt-6 sm:pb-7"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
          className="group relative overflow-hidden rounded-3xl bg-[#1A1518] px-6 py-10 shadow-[0_24px_60px_-24px_rgba(35,31,32,0.38)] sm:px-10 sm:py-12 lg:px-14 lg:py-14"
        >
          {/* Background Sneaker Photo with Smooth Reveal */}
          <div className="absolute inset-0 transition-transform duration-900 ease-out group-hover:scale-105">
            <RevealImage
              src="/1920x1080%20px-02.jpg.jpeg"
              alt="Calybzo signature footwear"
              className="h-full w-full object-cover object-[center_75%]"
            />
          </div>

          {/* Balanced Dark Readability Scrim */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/78 via-black/52 to-black/72" />

          {/* 2-Column Split Content */}
          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: Eyebrow, Heading, Subtitle, Contact Us Pill */}
            <div className="lg:col-span-6">
              <MotionFade y={12} duration={0.7}>
                <div className="flex items-center gap-3">
                  <span className="h-0.5 w-7 rounded-full bg-[#CC1D5A]" />
                  <span className="text-[11px] font-bold tracking-[0.22em] text-white/90 uppercase">
                    Get In Touch
                  </span>
                </div>
              </MotionFade>

              <RevealText
                as="h2"
                inView
                lines={["Let's Connect"]}
                delay={0.1}
                className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.25rem]"
              />

              <MotionFade delay={0.22} y={14}>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-white/80 sm:text-base">
                  Have questions, feedback, or a footwear order in mind? We&apos;d love to hear from you.
                </p>
              </MotionFade>

              <MotionFade delay={0.32} y={14} className="mt-6">
                <a
                  href="https://wa.me/918891627979?text=Hi%20CALYBZO%2C%20I%20would%20like%20to%20connect!"
                  target="_blank"
                  rel="noreferrer"
                  className="group/btn inline-flex items-center gap-2.5 rounded-full bg-[#CC1D5A] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(204,29,90,0.65)] transition-all duration-300 hover:bg-[#00548A] active:scale-[0.98]"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </a>
              </MotionFade>
            </div>

            {/* Right: Divider + 3 Frosted Glass Contact Cards */}
            <div className="relative lg:col-span-6 lg:border-l lg:border-white/25 lg:pl-10">
              <MotionSection staggerChildren={0.12} className="space-y-3">
                {CONTACT_ITEMS.map((item) => {
                  const Icon = item.icon
                  const cardContent = (
                    <div className="flex items-center gap-4 rounded-2xl border border-white/18 bg-black/40 px-4 py-3.5 backdrop-blur-md transition-all duration-300 hover:border-[#CC1D5A]/70 hover:bg-black/55 sm:px-5">
                      <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#CC1D5A]/85 text-white shadow-sm">
                        <Icon className="size-5" strokeWidth={1.85} />
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-sm font-bold text-white">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-white/80 sm:text-[13px]">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  )

                  return (
                    <motion.div key={item.id} variants={itemVariants}>
                      {item.href ? (
                        <a href={item.href} className="block">
                          {cardContent}
                        </a>
                      ) : (
                        cardContent
                      )}
                    </motion.div>
                  )
                })}
              </MotionSection>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
