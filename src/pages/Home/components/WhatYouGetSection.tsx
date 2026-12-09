import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { BarChart2, CreditCard, Shield, Users } from 'lucide-react'
import { HoverHighlightGrid } from '@/components/ui/hover-highlight'

const EASE = [0.22, 1, 0.36, 1] as const

const BENEFITS = [
  {
    icon: Shield,
    title: 'White label',
    description: 'Your logo, your colours, your name in every app store.',
  },
  {
    icon: CreditCard,
    title: 'Your revenue models',
    description:
      'Subscriptions, rentals and pay-per-view. Ads through your own ad partners.',
  },
  {
    icon: BarChart2,
    title: 'Reporting',
    description: 'See who is watching, where, and what they pay for.',
  },
  {
    icon: Users,
    title: 'A team that runs it',
    description:
      'Updates, store submissions and support, handled. Your team stays on programming.',
  },
] as const

export function WhatYouGetSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })

  return (
    // <section
    //   ref={sectionRef}
    //   className="relative z-10 w-full bg-black py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8"
    // >

    <section
      ref={sectionRef}
      className="relative z-10 w-full bg-black pt-16 sm:pt-20 lg:pt-24 pb-0 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-[1140px] mx-auto">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: EASE }}
          className="flex items-center gap-2.5 mb-5"
        >
          <span
            className="size-1.5 rounded-full bg-[#B84DFF] shadow-[0_0_10px_rgba(155,0,255,0.75)]"
            aria-hidden="true"
          />
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">
            What You Get
          </span>
        </motion.div>

        {/* Two-Column Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.05, ease: EASE }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-14"
        >
          <h2
            className="text-[30px] sm:text-[40px] lg:text-[46px] leading-[1.16] tracking-[-1px] text-[#faf9f5] font-normal max-w-[560px]"
            style={{ fontFamily: "'Adamina', Georgia, serif" }}
          >
            Your brand on the front. OTTFast behind it.
          </h2>

          <p className="text-[14.5px] sm:text-[15.5px] leading-[1.6] text-white/65 max-w-[380px] lg:pb-1">
            The apps, the platform and the people who keep them running.
          </p>
        </motion.div>

        {/* 4-Column Divided Feature Grid with VideoTools Sliding Hover Highlight */}
        <HoverHighlightGrid
          className="border-y border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-white/10"
          roundedClass="rounded-[18px]"
        >
          {BENEFITS.map((item, idx) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.65, delay: 0.1 + idx * 0.07, ease: EASE }}
                className="relative z-10 py-8 px-6 lg:px-7 rounded-[18px] cursor-pointer"
              >
                <div className="size-9 rounded-lg border border-white/15 bg-white/[0.03] flex items-center justify-center mb-6">
                  <Icon className="size-4 text-white/75" strokeWidth={1.75} />
                </div>
                <h3 className="text-[17px] sm:text-[18px] font-semibold text-white mb-2.5">
                  {item.title}
                </h3>
                <p className="text-[14px] sm:text-[14.5px] leading-[1.6] text-white/65">
                  {item.description}
                </p>
              </motion.div>
            )
          })}
        </HoverHighlightGrid>
      </div>
    </section>
  )
}
