import { useRef, type MouseEvent } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { DEVICE_LOGOS } from '@/data/products'

interface Visual5DProps {
  src: string
  alt: string
  glowColor?: string
  secondarySrc?: string
  className?: string
  maxHeightClass?: string
  imgClassName?: string
  blendScreen?: boolean
  spaceFloat?: boolean
  isStatic?: boolean
}

/**
 * Interactive 5D floating visual with mouse-tracked 3D perspective tilt,
 * continuous levitation, volumetric glow, and optional parallax secondary layer.
 */
export function Visual5D({
  src,
  alt,
  glowColor = 'rgba(164, 138, 251, 0.35)',
  secondarySrc,
  className = '',
  maxHeightClass = 'max-h-[420px]',
  imgClassName = '',
  blendScreen = false,
  spaceFloat = false,
  isStatic = false,
}: Visual5DProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 180,
    damping: 20,
  })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), {
    stiffness: 180,
    damping: 20,
  })

  if (isStatic) {
    return (
      <div className={`relative flex items-center justify-center select-none ${className}`}>
        <div
          className="absolute inset-8 rounded-full blur-3xl pointer-events-none opacity-55"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${glowColor}, transparent 70%)`,
          }}
        />
        <div className="relative z-10 w-full flex items-center justify-center">
          <img
            src={src}
            alt={alt}
            style={{ filter: `drop-shadow(0 22px 45px ${glowColor})` }}
            className={`w-full ${maxHeightClass} ${imgClassName || 'h-auto object-contain'} mx-auto ${
              blendScreen ? 'mix-blend-screen' : ''
            }`}
          />
        </div>
      </div>
    )
  }

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    mouseX.set(x)
    mouseY.set(y)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: '1200px' }}
      className={`relative flex items-center justify-center select-none ${className}`}
    >
      {/* Volumetric 5D Ambient Glow */}
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.45, 0.7, 0.45] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-8 rounded-full blur-3xl pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${glowColor}, transparent 70%)`,
        }}
      />

      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        animate={
          spaceFloat
            ? {
                y: [0, -14, 4, -8, 0],
                x: [0, 6, -5, 3, 0],
                rotateZ: [0, 1.8, -1.5, 0.8, 0],
                scale: [1, 1.04, 0.99, 1.02, 1],
              }
            : { y: [0, -10, 0], scale: [1, 1.03, 1] }
        }
        whileHover={{ scale: 1.08 }}
        transition={
          spaceFloat
            ? {
                duration: 7.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }
            : {
                y: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
                scale: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
              }
        }
        className="relative z-10 w-full flex items-center justify-center"
      >
        <img
          src={src}
          alt={alt}
          style={{
            transform: 'translateZ(35px)',
            filter: `drop-shadow(0 22px 45px ${glowColor})`,
          }}
          className={`w-full ${maxHeightClass} ${imgClassName || 'h-auto object-contain'} mx-auto ${
            blendScreen ? 'mix-blend-screen' : ''
          }`}
        />

        {secondarySrc && (
          <motion.img
            src={secondarySrc}
            alt=""
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            style={{
              transform: 'translateZ(75px)',
              filter: `drop-shadow(0 18px 30px ${glowColor})`,
            }}
            className="hidden sm:block absolute -bottom-4 -right-2 w-36 md:w-44 h-auto object-contain pointer-events-none rounded-xl"
          />
        )}
      </motion.div>
    </div>
  )
}

/**
 * Photorealistic 5D floating HTML5 & HLS Video Player stage with real looping video,
 * mouse-tracked 3D perspective tilt, and floating glassmorphic player HUD.
 */
export function HlsPlayer5D() {
  const containerRef = useRef<HTMLDivElement>(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [9, -9]), {
    stiffness: 180,
    damping: 20,
  })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-11, 11]), {
    stiffness: 180,
    damping: 20,
  })

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: '1200px' }}
      className="relative w-full py-4 select-none"
    >
      <motion.div
        animate={{ scale: [1, 1.06, 1], opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-6 rounded-full blur-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(45, 212, 191, 0.32), transparent 72%)',
        }}
      />

      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        animate={{ y: [0, -10, 0], scale: [1, 1.02, 1] }}
        whileHover={{ scale: 1.04 }}
        transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10 w-full max-w-[560px] mx-auto"
      >
        {/* 5D Space-Black Laptop Lid & Screen */}
        <div
          style={{ transform: 'translateZ(24px)' }}
          className="relative rounded-t-[18px] bg-gradient-to-b from-[#2a2d36] via-[#17191f] to-[#0e0f13] p-[9px] sm:p-[11px] border border-white/20 shadow-[0_24px_60px_-15px_rgba(45,212,191,0.32)]"
        >
          {/* Top Camera Dot */}
          <div className="mx-auto mb-1.5 size-1.5 rounded-full bg-[#2e323d] ring-1 ring-white/15" />

          {/* Laptop Display */}
          <div className="relative aspect-[16/10] w-full rounded-[8px] overflow-hidden bg-black ring-1 ring-white/10">
            <video
              src="/videos/15640303_1080_1920_60fps.mp4"
              poster="/ottfast-images/event-video-shooting%201.jpg"
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
            />
            {/* Subtle Glass Screen Reflection */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-white/[0.09] pointer-events-none" />
          </div>
        </div>

        {/* Laptop Hinge & Lower Metallic Base */}
        <div
          style={{ transform: 'translateZ(36px) rotateX(65deg)', transformOrigin: 'top center' }}
          className="relative mx-auto w-[108%] -ml-[4%] h-6 sm:h-7 rounded-b-[16px] bg-gradient-to-b from-[#343844] via-[#1c1f26] to-[#0a0b0e] border-t border-white/25 shadow-[0_18px_35px_rgba(0,0,0,0.85)]"
        >
          {/* Thumb Notch */}
          <div className="mx-auto w-20 h-1.5 rounded-b-full bg-[#0d0e12] border-x border-b border-white/15" />
        </div>
      </motion.div>
    </div>
  )
}

interface DeviceLogos5DProps {
  title?: string
  filterNames?: string[]
  className?: string
}

/**
 * Setplex-inspired single-line continuous horizontal marquee of supported device ecosystems.
 */
export function DeviceLogos5D({
  title = 'SUPPORTED ALL MAJOR DEVICES & PLATFORM',
  filterNames,
  className = '',
}: DeviceLogos5DProps) {
  const items = filterNames
    ? DEVICE_LOGOS.filter((d) => filterNames.includes(d.name))
    : DEVICE_LOGOS

  const baseItems = items.length < 6 ? [...items, ...items] : items
  const marqueeItems = [...baseItems, ...baseItems]

  return (
    <section
      className={`w-full py-10 sm:py-12 lg:py-14 px-4 sm:px-8 border-t border-white/10 bg-black overflow-hidden ${className}`}
    >
      <div className="max-w-[1160px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-12">
        {/* Left: Single-block Headline */}
        <div className="shrink-0 md:max-w-[290px] lg:max-w-[330px] md:pl-4 lg:pl-8">
          <h2 className="text-[15px] sm:text-[17px] lg:text-[18px] leading-[1.4] font-semibold tracking-[0.04em] text-[#faf9f5] uppercase">
            {title}
          </h2>
        </div>

        {/* Right: Single-line Continuous Logo Marquee (sharp edge clip, no fade, 4-5 logos visible) */}
        <div className="relative flex-1 w-full min-w-0 max-w-[740px] overflow-hidden">
          <div className="flex w-max items-center animate-marquee hover:[animation-play-state:paused]">
            {marqueeItems.map((device, idx) => (
              <div
                key={`${device.name}-${idx}`}
                className="flex items-center justify-center px-7 sm:px-9 lg:px-11 py-1 shrink-0 select-none"
              >
                <img
                  src={device.src}
                  alt={device.name}
                  className="h-7 sm:h-8 w-auto max-w-[130px] object-contain opacity-90 hover:opacity-100 transition-opacity duration-200"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
