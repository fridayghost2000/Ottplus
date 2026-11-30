import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useAnimationControls, useInView } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const AVR_WORK = {
  id: 'avr-cinemax',
  title: 'AVR Cinemax',
  description:
    'Stream the latest Kannada blockbusters, South Indian cinema, original web series, documentaries, and live sports in HD on AVR Cinemax OTT. Available on Android, iOS, Web & Smart TV.',
  mobileImage: '/ottfast-images/avrcinemax-mobile.jpg',
  circleImage: '/ottfast-images/avrcinemax-logo.png',
  href: 'https://avrcinemax.com/home',
}

const EASE = [0.22, 1, 0.36, 1] as const
const OSCAR_EASE = [0.76, 0, 0.24, 1] as const

export function AudienceShowcaseSection() {
  const cardRef = useRef<HTMLDivElement>(null)
  const dispMapRef = useRef<SVGFEDisplacementMapElement>(null)
  const rafIdRef = useRef<number | null>(null)
  const phoneControls = useAnimationControls()
  const isInView = useInView(cardRef, { once: true, amount: 0.25 })
  const [rippleKey, setRippleKey] = useState(0)

  // Drive SVG liquid water-ripple displacement wave + subtle phone frame zoom pulse
  const runWaterWave = useCallback(() => {
    phoneControls.start({
      scale: [1, 1.045, 1],
      transition: { duration: 0.42, times: [0, 0.35, 1], ease: [0.22, 1, 0.36, 1] },
    })

    const dispMap = dispMapRef.current
    const start = performance.now()
    const duration = 950

    if (rafIdRef.current) window.cancelAnimationFrame(rafIdRef.current)

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      // Smooth bell-shaped ripple wave: swells fast on drop impact, then settles cleanly to 0
      const wave = Math.sin(t * Math.PI) * (1 - t * 0.35)
      if (dispMap) {
        dispMap.setAttribute('scale', (wave * 44).toFixed(2))
      }
      if (t < 1) {
        rafIdRef.current = window.requestAnimationFrame(tick)
      } else if (dispMap) {
        dispMap.setAttribute('scale', '0')
        rafIdRef.current = null
      }
    }

    rafIdRef.current = window.requestAnimationFrame(tick)
  }, [phoneControls])

  const handlePhoneClick = () => {
    setRippleKey((prev) => prev + 1)
    runWaterWave()
  }

  // Trigger ripple once on initial scroll into view
  useEffect(() => {
    if (isInView) {
      runWaterWave()
    }
    return () => {
      if (rafIdRef.current) window.cancelAnimationFrame(rafIdRef.current)
    }
  }, [isInView, runWaterWave])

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
                  className="size-36 sm:size-44 rounded-full bg-black border border-white/15 p-0 flex items-center justify-center shrink-0 overflow-hidden shadow-[0_0_28px_rgba(245,158,11,0.14)] will-change-transform"
                >
                  <img
                    src={AVR_WORK.circleImage}
                    alt={AVR_WORK.title}
                    className="w-full h-full object-contain"
                  />
                </motion.div>
              </div>

              {/* Center: Interactive Phone Frame (with Hand Cursor on Hover & Water Ripple Animation on Click) */}
              <div className="lg:col-span-4 flex items-center justify-center">
                <motion.div
                  animate={phoneControls}
                  onClick={handlePhoneClick}
                  title="Click to interact"
                  className="relative z-20 lg:-my-14 w-[215px] xs:w-[240px] sm:w-[265px] lg:w-[285px] rounded-[36px] sm:rounded-[40px] border-[4px] sm:border-[5px] border-[#2b2b33] ring-1 ring-white/15 bg-[#08080b] p-1 shadow-[0_32px_90px_rgba(0,0,0,0.95)] will-change-transform cursor-pointer select-none group/phone hover:ring-white/30 transition-shadow"
                >
                  {/* Left Side Volume Buttons */}
                  <div className="hidden sm:block absolute -left-[7px] top-24 h-8 w-[3px] rounded-l-sm bg-[#34343e]" />
                  <div className="hidden sm:block absolute -left-[7px] top-36 h-11 w-[3px] rounded-l-sm bg-[#34343e]" />
                  {/* Right Side Power Button */}
                  <div className="hidden sm:block absolute -right-[7px] top-28 h-14 w-[3px] rounded-r-sm bg-[#34343e]" />

                  {/* Full-Bleed Edge-to-Edge Phone Screen with Water-Drop Ripple Filter */}
                  <div
                    style={{ perspective: '900px' }}
                    className="relative aspect-[9/19.5] w-full rounded-[33px] overflow-hidden bg-black"
                  >
                    {/* Hidden SVG Liquid Ripple Displacement Filter */}
                    <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
                      <defs>
                        <filter id="phone-water-ripple" x="-15%" y="-15%" width="130%" height="130%">
                          <feTurbulence
                            type="fractalNoise"
                            baseFrequency="0.018 0.025"
                            numOctaves="2"
                            seed="3"
                            result="noise"
                          />
                          <feDisplacementMap
                            ref={dispMapRef}
                            in="SourceGraphic"
                            in2="noise"
                            scale="0"
                            xChannelSelector="R"
                            yChannelSelector="G"
                          />
                        </filter>
                      </defs>
                    </svg>

                    {/* Overlaid Top Dynamic Island with Camera Lens */}
                    <div className="absolute top-2.5 left-1/2 -translate-x-1/2 z-20 h-4 w-20 rounded-full bg-black border border-white/10 flex items-center justify-end pr-2 pointer-events-none">
                      <span className="size-1.5 rounded-full bg-[#1e1b4b] ring-1 ring-indigo-400/30" />
                    </div>

                    <div
                      className="absolute inset-0"
                      style={{ filter: 'url(#phone-water-ripple)' }}
                    >
                      <img
                        src={AVR_WORK.mobileImage}
                        alt={AVR_WORK.title}
                        className="absolute inset-0 w-full h-full object-cover object-center will-change-transform rounded-[33px]"
                      />
                    </div>

                    {/* Expanding Water-Drop Ripple Ring Overlay (triggers on each click) */}
                    <AnimatePresence mode="popLayout">
                      {rippleKey > 0 && (
                        <motion.div
                          key={`ripple-${rippleKey}`}
                          initial={{ scale: 0.05, opacity: 0.75 }}
                          animate={{ scale: 3.4, opacity: 0 }}
                          transition={{ duration: 0.95, ease: OSCAR_EASE }}
                          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-36 rounded-full border-2 border-white/45 shadow-[0_0_24px_rgba(164,138,251,0.55)] pointer-events-none z-10"
                        />
                      )}
                    </AnimatePresence>

                    {/* Subtle Glass Screen Highlight */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.07] pointer-events-none z-10" />

                    {/* Overlaid Bottom Home Indicator Bar */}
                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 h-1 w-24 rounded-full bg-white/30 pointer-events-none" />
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
