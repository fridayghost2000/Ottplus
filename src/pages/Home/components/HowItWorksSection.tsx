import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { HoverHighlightGrid } from '@/components/ui/hover-highlight'

const EASE = [0.22, 1, 0.36, 1] as const

const STEPS = [
  {
    number: '01',
    title: 'Bring your content',
    description:
      'Upload your library and live sources. Set your plans, prices and regions.',
  },
  {
    number: '02',
    title: 'We build your apps',
    description:
      'OTTFast builds your branded apps for every screen and submits them to the stores.',
  },
  {
    number: '03',
    title: 'Launch and earn',
    description:
      'Go live. Schedule channels and events from the same CMS, and keep the revenue.',
  },
] as const

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })

  return (
    <section
      ref={sectionRef}
      className="relative z-10 w-full bg-black pt-16 sm:pt-20 lg:pt-24 pb-8 sm:pb-10 lg:pb-12 px-4 sm:px-6 lg:px-8"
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
            How It Works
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
            className="text-[30px] sm:text-[40px] lg:text-[46px] leading-[1.16] tracking-[-1px] text-[#faf9f5] font-normal max-w-[540px]"
            style={{ fontFamily: "'Adamina', Georgia, serif" }}
          >
            From your library to live apps in three steps
          </h2>

          <p className="text-[14.5px] sm:text-[15.5px] leading-[1.6] text-white/65 max-w-[380px] lg:pb-1">
            You bring the content. OTTFast builds, submits and runs the apps.
          </p>
        </motion.div>

        {/* 3-Column Steps with VideoTools Sliding Hover Highlight */}
        <HoverHighlightGrid
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
          roundedClass="rounded-[18px]"
        >
          {STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 18 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.12 + idx * 0.08, ease: EASE }}
              className="relative z-10 border-t border-white/15 p-6 rounded-[18px] cursor-pointer"
            >
              <div className="text-[12px] font-mono text-white/45 mb-4">
                {step.number}
              </div>
              <h3 className="text-[17px] sm:text-[18px] font-semibold text-white mb-2.5">
                {step.title}
              </h3>
              <p className="text-[14px] sm:text-[14.5px] leading-[1.6] text-white/65 max-w-[340px]">
                {step.description}
              </p>
            </motion.div>
          ))}
        </HoverHighlightGrid>

        {/* Bottom Callout Box */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, delay: 0.35, ease: EASE }}
          className="mt-10 sm:mt-12"
        >
          {/* <div className="inline-flex items-center gap-3 rounded-lg border border-white/10 bg-[#0d0d10] px-4 py-3">
            <span
              className="size-1.5 rounded-full bg-[#B84DFF] shadow-[0_0_10px_rgba(155,0,255,0.75)] shrink-0"
              aria-hidden="true"
            />
            <p className="text-[13px] sm:text-[13.5px] text-white/75">
              Apps in as little as 1 to 2 weeks, plus app store review. Nothing to build on your side.
            </p>
          </div> */}
        </motion.div>
      </div>
    </section>
  )
}
