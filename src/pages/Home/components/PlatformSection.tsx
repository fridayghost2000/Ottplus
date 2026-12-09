import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import lottie, { type AnimationItem } from 'lottie-web'

type PlatformTabKey = 'phone-tablet' | 'web' | 'connected-tv'

const PLATFORM_TABS: {
  key: PlatformTabKey
  label: string
  image: string
  imageAlt: string
}[] = [
  {
    key: 'phone-tablet',
    label: 'Phone & tablet',
    image: '/ottfast-images/work-phone-tablet.png',
    imageAlt: 'OTT Apps on Phone & Tablet',
  },
  {
    key: 'web',
    label: 'Web',
    image: '/ottfast-images/work-web.png',
    imageAlt: 'OTT Web Streaming Portal',
  },
  {
    key: 'connected-tv',
    label: 'Connected TV',
    image: '/ottfast-images/TVwork.png',
    imageAlt: 'OTT Apps on Connected TV',
  },
]

// Reusable Lottie Component for Brightcove's animated cards
interface LottieCardProps {
  animationPath: string
  isHovered: boolean
  className?: string
  reverseSpeed?: number
}

function LottieCard({
  animationPath,
  isHovered,
  className = '',
  reverseSpeed = 1.2,
}: LottieCardProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const animRef = useRef<AnimationItem | null>(null)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    if (!containerRef.current) return

    animRef.current = lottie.loadAnimation({
      container: containerRef.current,
      renderer: 'svg',
      loop: false,
      autoplay: false,
      path: animationPath,
    })

    animRef.current.addEventListener('DOMLoaded', () => {
      setIsLoaded(true)
    })

    return () => {
      animRef.current?.destroy()
      animRef.current = null
    }
  }, [animationPath])

  useEffect(() => {
    if (!animRef.current || !isLoaded) return

    if (isHovered) {
      animRef.current.setDirection(1)
      animRef.current.setSpeed(1)
      animRef.current.play()
    } else {
      animRef.current.setDirection(-1)
      animRef.current.setSpeed(reverseSpeed)
      animRef.current.play()
    }
  }, [isHovered, isLoaded, reverseSpeed])

  return <div ref={containerRef} className={className} />
}

// Corner Notch Arrow component with exact Brightcove inverted scooped-border cutout
interface CornerNotchProps {
  position: 'top-right' | 'top-left' | 'bottom-left'
  href?: string
  notchColor?: string
}

function CornerNotch({ position, href = '#', notchColor }: CornerNotchProps) {
  const defaultColors: Record<string, string> = {
    'top-right': '#2d285a',
    'top-left': '#33306a',
    'bottom-left': '#131224',
  }
  const color = notchColor || defaultColors[position]

  const notchClass =
    position === 'top-right'
      ? 'bc-notch-tr -top-1 -right-1 origin-top-right rounded-bl-[24px]'
      : position === 'top-left'
      ? 'bc-notch-tl -top-1 -left-1 origin-top-left rounded-br-[24px]'
      : 'bc-notch-bl -bottom-1 -left-1 origin-bottom-left rounded-tr-[24px]'

  return (
    <Link
      to={href}
      aria-label="View product"
      style={{ '--notch-color': color } as React.CSSProperties}
      className={`pointer-events-none absolute hidden lg:flex items-center justify-center size-16 z-30 scale-0 group-hover:scale-100 group-hover:pointer-events-auto transition-transform duration-150 ease-in-out cursor-pointer ${notchClass}`}
    >
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="stroke-white size-6 opacity-0 transition-opacity duration-150 ease-in-out group-hover:opacity-100"
      >
        <path
          d="M9.33398 22.6693L22.6673 9.33594"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9.33398 9.33594H22.6673V22.6693"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </Link>
  )
}

export function PlatformSection() {
  const navigate = useNavigate()
  // Hover states for Lottie animations on Card 3 & 4
  const [isCard3Hovered, setIsCard3Hovered] = useState(false)
  const [isCard4Hovered, setIsCard4Hovered] = useState(false)

  // Scroll-triggered animations on Mobile & Tablet (< 1024px)
  const [isCompactViewport, setIsCompactViewport] = useState(false)
  useEffect(() => {
    const checkViewport = () => setIsCompactViewport(window.innerWidth < 1024)
    checkViewport()
    window.addEventListener('resize', checkViewport)
    return () => window.removeEventListener('resize', checkViewport)
  }, [])

  const card1Ref = useRef<HTMLDivElement>(null)
  const card2Ref = useRef<HTMLDivElement>(null)
  const card3Ref = useRef<HTMLDivElement>(null)
  const card4Ref = useRef<HTMLDivElement>(null)
  const [activePlatformTab, setActivePlatformTab] = useState<PlatformTabKey>('phone-tablet')
  const currentPlatformTab =
    PLATFORM_TABS.find((t) => t.key === activePlatformTab) ?? PLATFORM_TABS[0]

  const isCard1InView = useInView(card1Ref, { amount: 0.5, margin: '0px 0px -22% 0px' })
  const isCard2InView = useInView(card2Ref, { amount: 0.5, margin: '0px 0px -22% 0px' })
  const isCard3InView = useInView(card3Ref, { amount: 0.5, margin: '0px 0px -22% 0px' })
  const isCard4InView = useInView(card4Ref, { amount: 0.5, margin: '0px 0px -22% 0px' })

  const isCard1Active = isCompactViewport && isCard1InView
  const isCard2Active = isCompactViewport && isCard2InView
  const isCard3Active = isCompactViewport && isCard3InView
  const isCard4Active = isCompactViewport && isCard4InView

  return (
    <section id="platform" className="relative w-full bg-black pt-14 pb-8 sm:pt-20 sm:pb-14 lg:py-28 overflow-hidden">
      {/* Inverted Border Scallop / Notch CSS Styles matching Brightcove */}
      <style>{`
        /* Top-Right Scooped Notch (Card 1) */
        .bc-notch-tr {
          background-color: var(--notch-color, #2d285a);
        }
        .bc-notch-tr::before {
          content: "";
          position: absolute;
          width: 48px;
          height: 48px;
          top: 0;
          left: -48px;
          border-radius: 50%;
          box-shadow: 24px -24px 0 0 var(--notch-color, #2d285a);
          pointer-events: none;
        }
        .bc-notch-tr::after {
          content: "";
          position: absolute;
          width: 48px;
          height: 48px;
          bottom: -48px;
          right: 0;
          border-radius: 50%;
          box-shadow: 24px -24px 0 0 var(--notch-color, #2d285a);
          pointer-events: none;
        }

        /* Top-Left Scooped Notch (Card 2 & 3) */
        .bc-notch-tl {
          background-color: var(--notch-color, #33306a);
        }
        .bc-notch-tl::after {
          content: "";
          position: absolute;
          width: 48px;
          height: 48px;
          top: 0;
          right: -48px;
          border-radius: 50%;
          box-shadow: -24px -24px 0 0 var(--notch-color, #33306a);
          pointer-events: none;
        }
        .bc-notch-tl::before {
          content: "";
          position: absolute;
          width: 48px;
          height: 48px;
          bottom: -48px;
          left: 0;
          border-radius: 50%;
          box-shadow: -24px -24px 0 0 var(--notch-color, #33306a);
          pointer-events: none;
        }

        /* Bottom-Left Scooped Notch (Card 4) */
        .bc-notch-bl {
          background-color: var(--notch-color, #131224);
        }
        .bc-notch-bl::after {
          content: "";
          position: absolute;
          width: 48px;
          height: 48px;
          bottom: 0;
          right: -48px;
          border-radius: 50%;
          box-shadow: -24px 24px 0 0 var(--notch-color, #131224);
          pointer-events: none;
        }
        .bc-notch-bl::before {
          content: "";
          position: absolute;
          width: 48px;
          height: 48px;
          top: -48px;
          left: 0;
          border-radius: 50%;
          box-shadow: -24px 24px 0 0 var(--notch-color, #131224);
          pointer-events: none;
        }
      `}</style>

      {/* Ambient Multi-Color Background Glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-85">
        <div
          className="absolute blur-[80px] h-[1400px] -left-[160px] -top-[90px] w-[1600px] rounded-full opacity-35"
          style={{
            backgroundImage:
              'linear-gradient(138.2deg, rgb(147, 51, 234) 0%, rgb(176, 72, 255) 50%, rgb(176, 72, 255) 100%)',
          }}
        />
        <div className="absolute blur-[70px] h-[1500px] left-[700px] -top-[200px] w-[1200px] rounded-full opacity-25 bg-gradient-to-r from-[#3b82f6] to-[#2dd4bf]" />
        <div className="absolute blur-[60px] h-[300px] -left-[80px] top-[40px] w-[600px] rounded-full opacity-20 bg-gradient-to-r from-[#fbbf24] to-[#f97316]" />
      </div>

      <div className="relative max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-[1280px] mx-auto mb-12 sm:mb-14 lg:mb-20">
          <h2
            className="inline-flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-4 gap-y-2 text-[28px] xs:text-[34px] sm:text-[46px] lg:text-[56px] leading-[1.18] lg:leading-[70px] tracking-[-1.1px] text-white font-normal px-2"
            style={{ fontFamily: "'Adamina', Georgia, serif" }}
          >
            <span>Your Streaming Platform Powered by</span>
            <img
              src="/ottfast-images/ottfast-wordmark.png"
              alt="OTT Fast"
              className="inline-block h-[1.8em] w-auto object-contain translate-y-[0.06em] select-none"
            />
          </h2>
        </div>

        {/* 4 Cards Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* ======================================================== */}
          {/* Card 1: Host and stream (Left Column - Tall Card)        */}
          {/* ======================================================== */}
          <div
            ref={card1Ref}
            data-active={isCard1Active ? 'true' : undefined}
            onClick={() => navigate('/products/ott-platform')}
            className="lg:row-span-2 relative bg-[#17171a] rounded-[18px] border border-white/5 flex flex-col justify-between overflow-hidden group transition-all duration-300 hover:border-white/10 data-[active=true]:border-white/10 hover:shadow-2xl data-[active=true]:shadow-2xl hover:shadow-purple-950/20 data-[active=true]:shadow-purple-950/20 cursor-pointer"
          >
            {/* Top-Right Scooped Corner Notch with Arrow */}
            <CornerNotch position="top-right" href="/products/ott-platform" notchColor="#2d285a" />

            <div className="flex h-full flex-col justify-between pb-8 sm:pb-10">
              <div>
                {/* Heading & Subtitle */}
                <div className="p-6 sm:p-8 pb-6 sm:pb-8 pr-16">
                  <h3 className="text-[24px] sm:text-[30px] xl:text-[32px] font-bold text-white tracking-tight mb-3 sm:whitespace-nowrap">
                    Your Choice of Platform
                  </h3>
                  <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#9e9e9e] max-w-md">
                    Movies, series and episodes in your own apps, with subscriptions, rentals and pay-per-view.
                  </p>
                </div>

                {/* Preview Image Container with Smooth Tab Transition */}
                <div className="relative px-6 sm:px-8 lg:mb-6">
                  <div className="relative origin-top transition-transform duration-300 ease-out group-hover:scale-[1.03] group-data-[active=true]:scale-[1.03] group-data-[active=true]:duration-700 group-data-[active=true]:delay-150">
                    <div className="relative aspect-[4/3] w-full flex items-center justify-center">
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={currentPlatformTab.key}
                          src={currentPlatformTab.image}
                          alt={currentPlatformTab.imageAlt}
                          initial={{ opacity: 0, scale: 0.96, y: 8 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.96, y: -8 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="max-h-full w-auto max-w-full object-contain select-none"
                        />
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom 3 Platform Selector Buttons */}
              <div
                className="relative px-6 sm:px-8 mt-5 flex flex-wrap items-center justify-center gap-2.5"
                onClick={(e) => e.stopPropagation()}
              >
                {PLATFORM_TABS.map((tab) => {
                  const isActive = tab.key === activePlatformTab
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setActivePlatformTab(tab.key)}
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
            </div>
          </div>

          {/* ======================================================== */}
          {/* Card 2: Live (Top Right Card)                            */}
          {/* ======================================================== */}
          <div
            ref={card2Ref}
            data-active={isCard2Active ? 'true' : undefined}
            onClick={() => navigate('/products/live-conferencing')}
            className="relative bg-[#17171a] rounded-[18px] border border-white/5 flex flex-col justify-end overflow-hidden group transition-all duration-300 hover:border-white/10 data-[active=true]:border-white/10 hover:shadow-2xl data-[active=true]:shadow-2xl hover:shadow-purple-950/20 data-[active=true]:shadow-purple-950/20 cursor-pointer"
          >
            {/* Top-Left Scooped Corner Notch with Arrow */}
            <CornerNotch position="top-left" href="/products/live-conferencing" notchColor="#33306a" />

            <div className="w-full flex-1 justify-between gap-4 sm:gap-6 lg:gap-8 flex flex-col sm:flex-row items-start sm:items-end pt-0 sm:pt-16">
              {/* Heading & Subtitle (Aligned to Bottom) */}
              <div className="w-full sm:max-w-[240px] shrink-0 self-start sm:self-end p-6 sm:p-8 lg:pr-0 lg:pb-8 lg:pl-8">
                <h3 className="text-[22px] sm:text-[26px] xl:text-[28px] font-bold text-white tracking-tight mb-3">
                  Live
                </h3>
                <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#9e9e9e] max-w-[240px]">
                  Events, matches and shows streamed live, with catch-up and a schedule your viewers can follow.
                </p>
              </div>

              {/* Animated Live Broadcast Widget with Pulsing Live Badge & Tilting Video Card */}
              <div className="relative w-full max-w-[290px] sm:max-w-[315px] lg:max-w-[330px] mx-auto sm:mx-0 shrink-0 self-center sm:self-end p-6 sm:p-8 lg:pt-0 lg:pr-8 lg:pb-8 lg:pl-0">
                {/* Animated LIVE Badge Above the Video Card */}
                <div className="mb-3 flex items-center justify-between transition-transform duration-300 ease-out group-hover:-translate-y-2 group-data-[active=true]:-translate-y-2">
                  <div className="inline-flex items-center gap-2 rounded-full bg-red-500/15 border border-red-500/40 px-3 py-1.5 shadow-[0_0_20px_rgba(239,68,68,0.28)]">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-80" />
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500" />
                    </span>
                    <span className="text-[11px] font-bold tracking-[0.12em] text-red-400 uppercase">
                      Live
                    </span>
                    <span className="flex items-end gap-[2px] h-3 ml-0.5" aria-hidden="true">
                      <span className="w-[2px] bg-red-400 rounded-full animate-pulse h-2" />
                      <span className="w-[2px] bg-red-400 rounded-full animate-pulse h-3 [animation-delay:150ms]" />
                      <span className="w-[2px] bg-red-400 rounded-full animate-pulse h-1.5 [animation-delay:300ms]" />
                    </span>
                  </div>
                </div>

                {/* Video Card: Tilts slightly and Elevates on Hover */}
                <div className="rounded-[12px] bg-[#222226] border border-white/10 relative p-1.5 transition-all duration-300 ease-out group-hover:-translate-y-3 group-data-[active=true]:-translate-y-3 group-hover:rotate-[2deg] group-data-[active=true]:rotate-[2deg] group-hover:shadow-[0_16px_36px_rgba(0,0,0,0.6)] group-data-[active=true]:shadow-[0_16px_36px_rgba(0,0,0,0.6)] group-data-[active=true]:duration-700 group-data-[active=true]:delay-150">
                  <div className="relative overflow-hidden rounded-[8px]">
                    <video
                      src="/videos/smallVideo.mp4"
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="aspect-video h-full w-full object-cover"
                    />
                  </div>

                  {/* Card Bottom Skeleton Lines */}
                  <div className="relative px-1 pt-2.5 pb-1 flex items-center justify-between">
                    <div className="flex flex-col gap-1.5">
                      <span className="bg-white/20 block h-1.5 w-24 rounded-full" />
                      <span className="bg-white/10 block h-1 w-14 rounded-full" />
                    </div>
                    <span className="text-white/40 text-sm">⋮</span>
                  </div>
                </div>

                {/* 5. Hand Cursor Icon that Floats Down into View on Hover */}
                <img
                  src="/brightcove/cursor.d567ed81.svg"
                  alt="Hover cursor"
                  className="pointer-events-none absolute right-4 bottom-2 opacity-0 translate-y-0 transition-all duration-300 ease-out group-hover:opacity-100 group-data-[active=true]:opacity-100 group-hover:translate-y-4 group-data-[active=true]:translate-y-4 group-data-[active=true]:duration-700 group-data-[active=true]:delay-200 z-20 drop-shadow-xl"
                />
              </div>
            </div>
          </div>

          {/* ======================================================== */}
          {/* Card 3: Leverage analytics (Middle Right Card)           */}
          {/* ======================================================== */}
          <div
            ref={card3Ref}
            data-active={isCard3Active ? 'true' : undefined}
            onClick={() => navigate('/products/ai-analytics')}
            onMouseEnter={() => setIsCard3Hovered(true)}
            onMouseLeave={() => setIsCard3Hovered(false)}
            className="relative bg-[#17171a] rounded-[18px] border border-white/5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between overflow-hidden group transition-all duration-300 hover:border-white/10 data-[active=true]:border-white/10 hover:shadow-2xl data-[active=true]:shadow-2xl hover:shadow-purple-950/20 data-[active=true]:shadow-purple-950/20 min-h-[320px] cursor-pointer"
          >
            {/* Top-Left Scooped Corner Notch with Arrow */}
            <CornerNotch position="top-left" href="/products/ai-analytics" notchColor="#231f47" />

            <div className="justify-between gap-6 sm:gap-8 lg:flex items-center h-full">
              {/* Heading & Subtitle */}
              <div className="shrink-0 content-end pt-0 pl-0 sm:pl-6 max-w-xs mb-6 lg:mb-0">
                <h3 className="text-[24px] sm:text-[28px] lg:text-[32px] font-bold text-white tracking-tight mb-3">
                  24/7 FAST channels
                </h3>
                <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#9e9e9e]">
                  Schedule linear channels from your library, with an EPG and SCTE-35 markers for your ad partners.
                </p>
              </div>

              {/* Lottie Animation: Donut Chart + Connecting Lines + Video Previews */}
              <div className="relative -mr-6 w-full sm:w-[340px] h-[280px] flex items-center justify-center shrink-0">
                <LottieCard
                  animationPath="/lottie/bento-analytics.json"
                  isHovered={isCard3Hovered || isCard3Active}
                  className="w-full h-full scale-110 translate-x-7 sm:translate-x-0"
                />
              </div>
            </div>
          </div>

          {/* ======================================================== */}
          {/* Card 4: Monetize your content (Bottom Full Width Card)   */}
          {/* ======================================================== */}
          <div
            ref={card4Ref}
            data-active={isCard4Active ? 'true' : undefined}
            onClick={() => navigate('/products/monetization')}
            onMouseEnter={() => setIsCard4Hovered(true)}
            onMouseLeave={() => setIsCard4Hovered(false)}
            className="lg:col-span-2 relative bg-[#17171a] rounded-[18px] border border-white/5 p-6 pb-4 sm:p-8 sm:pb-6 lg:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3 sm:gap-5 lg:gap-8 overflow-hidden group transition-all duration-300 hover:border-white/10 data-[active=true]:border-white/10 hover:shadow-2xl data-[active=true]:shadow-2xl hover:shadow-purple-950/20 data-[active=true]:shadow-purple-950/20 cursor-pointer"
          >
            {/* Bottom-Left Scooped Corner Notch with Arrow */}
            <CornerNotch position="bottom-left" href="/products/monetization" notchColor="#131224" />

            {/* Heading & Subtitle */}
            <div className="max-w-md pb-0 pl-0 lg:pl-10 shrink-0">
              <h3 className="text-[26px] sm:text-[30px] font-bold text-white tracking-tight mb-3">
                Monetize your content
              </h3>
              <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#9e9e9e]">
                Turn views into revenue with flexible monetization tools built to scale your success.
              </p>
            </div>

            {/* Lottie Animation: Monetization Stream Clips & Badges */}
            <div className="relative w-full lg:w-[65%] h-[150px] sm:h-[190px] lg:h-[280px] flex items-center justify-center overflow-hidden lg:overflow-visible">
              <LottieCard
                animationPath="/lottie/bento-monetization.json"
                isHovered={isCard4Hovered || isCard4Active}
                reverseSpeed={1.5}
                className="w-[200%] lg:w-full h-[250px] sm:h-[270px] lg:h-full shrink-0 scale-105 sm:scale-110 lg:scale-100"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
