import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LiquidMetalButton } from '@/components/ui/liquid-metal-button'
import { DeviceLogos5D } from '@/components/ui/visual-5d'
import { RippleGrid } from '@/components/ui/ripple-grid'

const EASE = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const navigate = useNavigate()

  return (
    <section className="relative w-full bg-black text-[#faf9f5] pt-[80px] sm:pt-[96px] pb-12 sm:pb-20 px-4 sm:px-6 overflow-hidden">
      {/* Interactive WebGL RippleGrid Background */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <RippleGrid
          glow={0.4}
          rippleStrength={0}
          autoRipple="none"
          rippleInterval={0.5}
          cellSize={45}
          opacity={0.45}
        />
      </div>

      {/* Subtle bottom fade to blend seamlessly into the next section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black via-black/70 to-transparent z-0" />

      {/* Top Header Area: Heading & Subtitle / CTA */}
      <div className="relative z-10 max-w-[1405px] mx-auto px-2 sm:px-8 lg:px-[41px] pt-6 sm:pt-10 pb-0 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 sm:gap-12">
        {/* Heading 1 */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: EASE }}
          className="w-full lg:max-w-[820px] xl:max-w-[992px]"
        >
          <h1
            className="text-[26px] xs:text-[30px] sm:text-[42px] lg:text-[52px] leading-[1.15] lg:leading-[62px] tracking-[-1px] sm:tracking-[-1.5px] lg:tracking-[-2px] text-[#faf9f5] font-normal"
            style={{ fontFamily: "'Adamina', Georgia, serif" }}
          >
            Your Streaming Empire.
            <br />
            From Our Source.
          </h1>
        </motion.div>

        {/* Paragraph & Contact Sales Button */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: EASE }}
          className="flex flex-col gap-[20px] sm:gap-[24px] w-full max-w-[300px] lg:pt-2"
        >
          <p className="text-[15px] sm:text-[18px] leading-[23px] sm:leading-[25px] text-[rgba(250,249,245,0.72)] font-sans">
            Thoughtfully designed OTT ecosystem to connect your content to the world.
          </p>

          <div>
            <LiquidMetalButton
              label="Contact Sales"
              onClick={() => navigate('/request-demo')}
            />
          </div>
        </motion.div>
      </div>

      {/* Hero Multi-Device Showcase Image */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-2 sm:px-6 -mt-2 sm:-mt-6 lg:-mt-10">
        {/* Subtle bottom cyan/blue ambient glow matching the device showcase */}
        <div
          className="pointer-events-none absolute left-1/2 -bottom-6 -translate-x-1/2 w-[55%] h-24 rounded-full blur-3xl opacity-55"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(56, 189, 248, 0.45) 0%, rgba(14, 165, 233, 0.15) 55%, transparent 80%)',
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.18, ease: EASE }}
          className="relative w-full flex items-center justify-center"
        >
          <img
            src="/ottfast-images/heroimg.png"
            alt="OTTFast Multi-Device Streaming Ecosystem"
            className="w-full max-w-[1380px] h-auto object-contain mx-auto select-none drop-shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
          />
        </motion.div>
      </div>

      {/* Supported All Major Devices & Platform Strip */}
      <div className="relative z-10 -mt-8 sm:-mt-14 lg:-mt-20">
        <DeviceLogos5D className="!bg-transparent !border-t-0 !py-0 sm:!py-1" />
      </div>
    </section>
  )
}
