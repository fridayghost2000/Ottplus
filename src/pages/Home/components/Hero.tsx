import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LiquidMetalButton } from '@/components/ui/liquid-metal-button'

const CURVED_ARCH_PATH = 'M 0,0.34 Q 0.24,0.015 0.5,0 Q 0.76,0.015 1,0.34 L 1,1 L 0,1 Z'
const FULL_RECT_PATH = 'M 0,0 Q 0.24,0 0.5,0 Q 0.76,0 1,0 L 1,1 L 0,1 Z'

export function Hero() {
  const navigate = useNavigate()
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section
      className="relative w-full bg-black text-[#faf9f5] pt-[80px] sm:pt-[90px] pb-[30px] px-3 sm:px-6 overflow-hidden"
    >
      {/* Top Header Area: Heading & Subtitle / CTA */}
      <div className="max-w-[1405px] mx-auto px-2 sm:px-8 lg:px-[41px] pt-6 sm:pt-14 pb-8 sm:pb-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 sm:gap-12">
        {/* Heading 1 */}
        <div className="w-full lg:max-w-[820px] xl:max-w-[992px]">
          <h1
            className="text-[30px] xs:text-[38px] sm:text-[54px] lg:text-[72px] leading-[1.15] lg:leading-[89px] tracking-[-1.5px] sm:tracking-[-2px] lg:tracking-[-3.3px] text-[#faf9f5] font-normal"
            style={{ fontFamily: "'Adamina', Georgia, serif" }}
          >
            Your Streaming Empire.
            <br />
            From Our Source.
          </h1>
        </div>

        {/* Paragraph & Contact Sales Button */}
        <div className="flex flex-col gap-[20px] sm:gap-[24px] w-full max-w-[290px] lg:pt-2">
          <p className="text-[15px] sm:text-[18.6px] leading-[23px] sm:leading-[25.1px] text-[rgba(250,249,245,0.7)] font-sans">
            Thoughtfully designed OTT ecosystem to connect your content to the world.
          </p>

          <div>
            <LiquidMetalButton
              label="Contact Sales"
              onClick={() => navigate('/request-demo')}
            />
          </div>
        </div>
      </div>

      {/* Hero Video Visual with Scroll-Flattening Curved Arch */}
      <div className="max-w-[1870px] mx-auto">
        <div className="relative w-full h-[280px] xs:h-[340px] sm:h-[480px] md:h-[580px] lg:h-[681px] bg-black overflow-hidden rounded-[12px]">
          {/* Responsive SVG clipPath: static curved arch at top, snaps to full corner on scroll */}
          <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
            <defs>
              <clipPath id="hero-video-arch-clip" clipPathUnits="objectBoundingBox">
                <motion.path
                  initial={{ d: CURVED_ARCH_PATH }}
                  animate={{ d: isScrolled ? FULL_RECT_PATH : CURVED_ARCH_PATH }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                />
              </clipPath>
            </defs>
          </svg>

          {/* Video with smooth top-right arch slide that flattens to a sharp rectangle on scroll; top-left stays sharp */}
          <div
            style={{
              clipPath: 'url(#hero-video-arch-clip)',
            }}
            className="absolute inset-0 overflow-hidden bg-black pointer-events-none select-none"
          >
            <video
              src="/videos/Media%20Platorms%20for.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Floating Explore CTA Button */}
          <div className="absolute right-4 sm:right-9 bottom-4 sm:bottom-9 z-10">
            <LiquidMetalButton
              label="Explore"
              onClick={() => {
                const el = document.getElementById('platform')
                el?.scrollIntoView({ behavior: 'smooth' })
              }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
