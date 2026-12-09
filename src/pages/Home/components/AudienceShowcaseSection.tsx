import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'

const AVR_WORK = {
  id: 'avr-cinemax',
  title: 'AVR Cinemax',
  circleImage: '/ottfast-images/avrcinemax-logo.png',
}

type ScreenCategoryKey = 'phone-tablet' | 'web' | 'connected-tv'

const SCREEN_TABS: {
  key: ScreenCategoryKey
  label: string
  badges: string[]
  description: string
  image: string
  imageAlt: string
}[] = [
  {
    key: 'phone-tablet',
    label: 'Phone and tablet',
    badges: ['iOS', 'Android'],
    description: 'In the App Store and on Google Play, under your name.',
    image: '/ottfast-images/work-phone-tablet.png',
    imageAlt: 'AVR Cinemax Phone and Tablet Apps',
  },
  {
    key: 'web',
    label: 'Web',
    badges: ['Browser'],
    description: 'A responsive web app on your own domain.',
    image: '/ottfast-images/work-web.png',
    imageAlt: 'AVR Cinemax Web Streaming Portal',
  },
  {
    key: 'connected-tv',
    label: 'Connected TV',
    badges: ['Roku', 'Samsung', 'LG', 'Vizio', 'Apple TV', 'Fire TV', 'Android TV'],
    description: 'Native apps in each TV store, with your name and icon on the home screen.',
    image: '/ottfast-images/TVwork.png',
    imageAlt: 'AVR Cinemax Connected TV Apps',
  },
]

const EASE = [0.22, 1, 0.36, 1] as const

export function AudienceShowcaseSection() {
  const cardRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(cardRef, { once: true, amount: 0.25 })
  const [activeTab, setActiveTab] = useState<ScreenCategoryKey>('phone-tablet')

  const currentIndex = SCREEN_TABS.findIndex((t) => t.key === activeTab)
  const currentTab = SCREEN_TABS[currentIndex] ?? SCREEN_TABS[0]

  const handlePrev = () => {
    const prevIndex = (currentIndex - 1 + SCREEN_TABS.length) % SCREEN_TABS.length
    setActiveTab(SCREEN_TABS[prevIndex].key)
  }

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % SCREEN_TABS.length
    setActiveTab(SCREEN_TABS[nextIndex].key)
  }

  // Preload all tab images so switching tabs (including Connected TV) is instant
  useEffect(() => {
    SCREEN_TABS.forEach((tab) => {
      const img = new Image()
      img.src = tab.image
    })
  }, [])

  return (
    <section className="relative z-10 w-full bg-black pt-8 pb-16 lg:pt-16 lg:pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1405px] mx-auto">
        <div className="text-center max-w-4xl mx-auto mb-16 sm:mb-20 lg:mb-28">
          <h2
            className="text-[32px] sm:text-[42px] lg:text-[49.6px] leading-[1.2] tracking-[-1.2px] text-[#faf9f5] font-normal"
            style={{ fontFamily: "'Adamina', Georgia, serif" }}
          >
            How We Solve Problems
          </h2>
        </div>

        <div
          ref={cardRef}
          className="relative rounded-[16px] bg-[#121215] border border-white/[0.06] px-6 sm:px-10 lg:px-14 py-8 sm:py-10 lg:py-12 overflow-hidden"
        >
          <div className="relative flex items-center lg:min-h-[460px]">
            {/* 2-Column Flex Layout: Left (Logo + 3 Buttons + Screen Panel) | Right (Dynamic Device Showcase Image) */}
            <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-10">
              {/* Left: Logo + 3 Platform Buttons + Interactive Screen Details */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.75, ease: EASE }}
                className="w-full lg:w-[440px] shrink-0 flex flex-col items-start gap-4"
              >
                {/* Logo (larger, brighter, left-aligned) */}
                <img
                  src={AVR_WORK.circleImage}
                  alt={AVR_WORK.title}
                  className="h-24 sm:h-28 lg:h-32 w-auto object-contain mix-blend-lighten brightness-115 contrast-110 drop-shadow-[0_0_18px_rgba(245,158,11,0.22)] select-none"
                />

                {/* 3 Platform Selector Buttons */}
                <div className="flex flex-wrap items-center gap-2.5">
                  {SCREEN_TABS.map((tab) => {
                    const isActive = tab.key === activeTab
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        onClick={() => setActiveTab(tab.key)}
                        className={`px-4 py-2 rounded-lg text-[13px] font-medium border transition-all duration-200 cursor-pointer ${
                          isActive
                            ? 'bg-white/10 border-white/30 text-white shadow-[0_0_18px_rgba(255,255,255,0.08)]'
                            : 'bg-white/[0.03] border-white/10 text-white/60 hover:text-white hover:border-white/20'
                        }`}
                      >
                        {tab.label}
                      </button>
                    )
                  })}
                </div>

                {/* Active Platform Screen Details Card (fixed height so outer container never resizes) */}
                <div className="w-full max-w-[490px] rounded-[12px] border border-white/10 bg-[#0b0b0e] p-5 sm:p-6 min-h-[205px] sm:h-[205px] flex flex-col justify-start">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentTab.key}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22, ease: EASE }}
                      className="space-y-4"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        {currentTab.badges.map((badge) => (
                          <span
                            key={badge}
                            className="px-3 py-1.5 rounded-md bg-[#16161b] border border-white/12 text-[12.5px] font-semibold text-white tracking-tight"
                          >
                            {badge}
                          </span>
                        ))}
                      </div>

                      <p className="text-[14px] sm:text-[15px] leading-[1.6] text-white/70">
                        {currentTab.description}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Slider Controls right below the details card */}
                <div className="w-full max-w-[490px] flex items-center justify-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous platform"
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 flex items-center justify-center text-white transition-all cursor-pointer border border-white/10"
                  >
                    <svg className="w-4 h-4 rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next platform"
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 flex items-center justify-center text-white transition-all cursor-pointer border border-white/10"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </motion.div>

              {/* Right: Dynamic Device Showcase Image with Instant Crossfade */}
              <div className="w-full lg:flex-1 min-w-0 flex items-center justify-center">
                <div className="relative w-full h-[320px] sm:h-[380px] lg:h-[450px] flex items-center justify-center">
                  <AnimatePresence initial={false}>
                    <motion.img
                      key={currentTab.key}
                      src={currentTab.image}
                      alt={currentTab.imageAlt}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.22, ease: EASE }}
                      className="absolute inset-0 m-auto max-h-full max-w-full w-full h-full object-contain scale-110 lg:scale-[1.16] select-none drop-shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
                    />
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
