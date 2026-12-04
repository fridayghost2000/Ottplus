import { useRef } from 'react'
import { motion, useAnimationControls, useInView } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const AVR_WORK = {
  id: 'avr-cinemax',
  title: 'AVR Cinemax',
  description:
    'Stream the latest Kannada blockbusters, South Indian cinema, original web series, documentaries, and live sports in HD on AVR Cinemax OTT. Available on Android, iOS, Web & Smart TV.',
  mobileImage: '/ottfast-images/avr-cinemax-screen.jpg',
  circleImage: '/ottfast-images/avrcinemax-logo.png',
  href: 'https://avrcinemax.com/home',
}

const EASE = [0.22, 1, 0.36, 1] as const

export function AudienceShowcaseSection() {
  const cardRef = useRef<HTMLDivElement>(null)
  const phoneControls = useAnimationControls()
  const isInView = useInView(cardRef, { once: true, amount: 0.25 })

  const handlePhoneClick = () => {
    phoneControls.start({
      scale: [1, 1.06, 1],
      transition: { duration: 0.45, times: [0, 0.4, 1], ease: EASE },
    })
  }

  return (
    <section className="relative z-10 w-full bg-black pt-8 pb-16 lg:pt-16 lg:pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1405px] mx-auto">
        <div className="text-center max-w-4xl mx-auto mb-16 sm:mb-20 lg:mb-28">
          <h2
            className="text-[32px] sm:text-[42px] lg:text-[49.6px] leading-[1.2] tracking-[-1.2px] text-[#faf9f5] font-normal"
            style={{ fontFamily: "'Adamina', Georgia, serif" }}
          >
            Our Work
          </h2>
        </div>

        <div
          ref={cardRef}
          className="relative rounded-[16px] bg-[#121215] border border-white/[0.06] px-4 sm:px-10 lg:px-14 py-6 sm:py-8 lg:py-0 overflow-visible"
        >
          <div className="relative flex items-center lg:min-h-[380px]">
            {/* 3-Column Layout */}
            <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left: AVR Cinemax Circle Logo */}
              <div className="lg:col-span-4 h-[210px] lg:h-[380px] flex items-center justify-center overflow-hidden">
                <motion.div
                  initial={{ opacity: 0, scale: 0.92, filter: 'blur(10px)' }}
                  animate={isInView ? { opacity: 1, scale: 1, filter: 'blur(0px)' } : {}}
                  transition={{ duration: 0.95, ease: EASE }}
                  className="size-44 sm:size-52 lg:size-56 rounded-full bg-black p-0 flex items-center justify-center shrink-0 overflow-hidden will-change-transform"
                >
                  <img
                    src={AVR_WORK.circleImage}
                    alt={AVR_WORK.title}
                    className="w-full h-full object-contain"
                  />
                </motion.div>
              </div>

              {/* Center: Interactive Phone Frame (Zoom in-out on Click) */}
              <div className="lg:col-span-4 flex items-center justify-center">
                <motion.div
                  animate={phoneControls}
                  onClick={handlePhoneClick}
                  title="Click to zoom"
                  className="relative z-20 lg:-my-14 w-[225px] xs:w-[250px] sm:w-[275px] lg:w-[295px] rounded-[42px] sm:rounded-[46px] p-[8px] sm:p-[10px] bg-gradient-to-b from-[#2c2c30] via-[#18181b] to-[#232327] border border-white/15 shadow-[0_32px_90px_rgba(0,0,0,0.95)] will-change-transform cursor-pointer select-none"
                >
                  {/* Inner Phone Screen */}
                  <div className="relative aspect-[9/19.2] w-full rounded-[34px] sm:rounded-[36px] overflow-hidden bg-black flex flex-col ring-1 ring-black">
                    {/* Top iOS Status Bar + Dynamic Island */}
                    <div className="relative z-20 flex items-center justify-between px-5 pt-2.5 pb-1.5 bg-black shrink-0">
                      <span className="text-[10px] font-semibold tracking-tight text-white">
                        9:41
                      </span>
                      <div className="w-[68px] h-[18px] rounded-full bg-[#09090b] border border-white/[0.08] flex items-center justify-end pr-2">
                        <div className="size-2 rounded-full bg-[#171722] ring-1 ring-white/10" />
                      </div>
                      <div className="flex items-center gap-1 text-white">
                        <svg className="w-3 h-2.5 fill-current" viewBox="0 0 16 12" aria-hidden="true">
                          <rect x="0" y="7" width="2.5" height="5" rx="0.6" />
                          <rect x="4" y="5" width="2.5" height="7" rx="0.6" />
                          <rect x="8" y="3" width="2.5" height="9" rx="0.6" />
                          <rect x="12" y="0" width="2.5" height="12" rx="0.6" />
                        </svg>
                        <div className="w-4 h-2 rounded-[2.5px] border border-white/70 p-[1px] flex items-center">
                          <div className="w-full h-full bg-white rounded-[1px]" />
                        </div>
                      </div>
                    </div>

                    {/* App Screen Screenshot */}
                    <div className="relative flex-1 w-full overflow-hidden bg-black">
                      <img
                        src={AVR_WORK.mobileImage}
                        alt={AVR_WORK.title}
                        className="w-full h-full object-cover object-top will-change-transform"
                      />
                    </div>

                    {/* Subtle Glass Screen Highlight */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.06] pointer-events-none z-20" />
                  </div>
                </motion.div>
              </div>

              {/* Right: AVR Cinemax Description & External Link */}
              <div className="lg:col-span-4 h-[210px] lg:h-[380px] flex items-center overflow-hidden">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
                  className="w-full flex flex-col justify-center gap-6 will-change-transform"
                >
                  <p className="text-[14.5px] sm:text-[15.5px] leading-[24px] text-white/80 font-light">
                    {AVR_WORK.description}
                  </p>

                  <div className="flex justify-end">
                    <a
                      href={AVR_WORK.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-white hover:text-[#A48AFB] transition-colors"
                    >
                      <span>Learn more</span>
                      <ArrowUpRight className="size-3.5" />
                    </a>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
