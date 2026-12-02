import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Check, ShieldCheck, Sparkles, Zap } from 'lucide-react'
import { LiquidMetalButton } from '@/components/ui/liquid-metal-button'
import { HoverHighlightGrid } from '@/components/ui/hover-highlight'
import { DeviceLogos5D } from '@/components/ui/visual-5d'
import { CTASection } from '@/pages/Home/components/CTASection'

interface PricingTier {
  name: string
  tagline: string
  price: string
  period: string
  featured?: boolean
  features: string[]
}

const PRICING_TIERS: PricingTier[] = [
  {
    name: 'Standard',
    tagline: 'Fully-featured, white labeled website/app with Hosting and CDN',
    price: '$299',
    period: '/ month',
    features: [
      'Unlimited Content & Users',
      '2,000 Concurrent Users',
      '2 Admin accounts',
      'Visual Designer for Website & Mobile Apps',
      'Monetization Engine (SVOD, TVOD/PPV, AVOD)',
      'Shared Hosting Server',
      '1 TB bandwidth, 1 TB storage & 500 GB encoding free/mo',
      'DRM at US $0.01 per view',
      'Built-in Amazon CDN',
      'Email & Ticketing System',
    ],
  },
  {
    name: 'Professional',
    tagline: 'Standard + Alie Recommendation Engine, DRM & Other Premium Features',
    price: '$1,399',
    period: '/ month',
    featured: true,
    features: [
      'Unlimited Content & Users',
      '10,000 Concurrent Users',
      '5 Admin accounts',
      'Visual Designer for Website & Mobile Apps',
      'Monetization Engine (SVOD, TVOD/PPV, AVOD)',
      'Shared Hosting Server',
      '2 TB bandwidth, 2 TB storage & 1 TB encoding free/mo',
      'DRM Price Included',
      'Built-in Amazon CDN or Bring Your Own CDN',
      'Integration with 3rd party software',
      'Email, Ticketing System & SLA',
    ],
  },
  {
    name: 'Enterprise',
    tagline: 'Professional + Dedicated Server & Enterprise Support',
    price: '$2,900',
    period: '/ month',
    features: [
      'Unlimited Content & Users',
      '50,000 Concurrent Users',
      '10 Admin accounts',
      'Visual Designer for Website & Mobile Apps',
      'Monetization Engine (SVOD, TVOD/PPV, AVOD)',
      'Dedicated Server with Auto-scaling',
      '5 TB bandwidth, 5 TB storage & 3 TB encoding free/mo',
      'DRM Price Included',
      'Built-in Amazon CDN or Bring Your Own CDN',
      'Integration with 3rd party software',
      'Staging Environment Available',
      'Email, Ticketing, SLA, Phone, Weekly Meetings & Dedicated Account Manager',
    ],
  },
  {
    name: 'Ultimate',
    tagline: 'Enterprise + Unlimited concurrent users, monthly security & performance reports',
    price: '$8,000+',
    period: '/ month',
    features: [
      'Unlimited Content & Users',
      'Unlimited Concurrent Users',
      'Unlimited Admin accounts',
      'Visual Designer for Website & Mobile Apps',
      'Monetization Engine (SVOD, TVOD/PPV, AVOD)',
      'Dedicated Server with Auto-scaling',
      '10 TB bandwidth, 10 TB storage & 6 TB encoding free/mo',
      'DRM Price Included',
      'Built-in Amazon CDN or Bring Your Own CDN',
      'Monthly Security & Performance Reports',
      'Staging Environment + Dedicated Account Manager',
    ],
  },
]

const PLAN_GUARANTEES = [
  {
    icon: <Sparkles className="size-4 text-[#A48AFB]" />,
    title: 'Earn 100% of Content Revenue',
    description:
      'Every plan charges 0% commission on your subscriptions, pay-per-view tickets, rentals, and ad revenue.',
  },
  {
    icon: <Zap className="size-4 text-[#38BDF8]" />,
    title: 'Limitless Content & Users',
    description:
      'Upload unlimited videos, series, and channels with no per-user tax as your subscriber base grows.',
  },
  {
    icon: <ShieldCheck className="size-4 text-[#4ADE80]" />,
    title: 'Flexible Infra & Multi-DRM',
    description:
      'Included monthly bandwidth, storage, and encoding with transparent infrastructure overage rates and built-in CDN.',
  },
]

export default function PricingPage() {
  const navigate = useNavigate()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [])

  return (
    <div className="w-full bg-black text-[#faf9f5] overflow-x-hidden">
      <div className="max-w-[1920px] mx-auto relative">
        {/* Centered Hero Section (matching /products/video-hosting-cms) */}
        <section className="relative w-full bg-black min-h-[520px] sm:min-h-[600px] lg:min-h-[680px] flex items-center pt-[120px] sm:pt-[140px] pb-20 lg:pb-28 px-4 sm:px-8 overflow-hidden">
          <motion.img
            src="/ottfast-images/Apa-itu-Server-Pengertian-Fungsi-Cara-Kerja-dan-Jenisnya%201.png"
            alt=""
            animate={{ scale: [1.02, 1.06, 1.02] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full object-cover object-right opacity-90 pointer-events-none select-none"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black to-transparent pointer-events-none" />

          <div className="relative z-10 w-full max-w-[1405px] mx-auto">
            <div className="max-w-4xl mx-auto text-center space-y-6 py-8 sm:py-16 lg:py-24">
              <h1
                className="text-[28px] xs:text-[36px] sm:text-[50px] lg:text-[62px] leading-[1.15] tracking-[-1.5px] sm:tracking-[-1.8px] text-[#faf9f5] font-normal break-words"
                style={{ fontFamily: "'Adamina', Georgia, serif" }}
              >
                Every Plan Offers Limitless Content &amp; Users.
              </h1>
              <p className="text-[15px] sm:text-[18px] leading-[25px] sm:leading-[27px] text-[rgba(250,249,245,0.72)] max-w-2xl mx-auto">
                Nothing except Revenue. Earn 100% of your content revenue with white-labeled apps,
                built-in Amazon CDN, and multi-model monetization.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-2">
                <LiquidMetalButton
                  label="Request Demo"
                  onClick={() => navigate('/request-demo')}
                />
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] text-[14px] font-medium text-white transition-colors"
                >
                  <span>Explore All Products</span>
                  <ArrowRight className="size-4 text-[#A48AFB]" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 4 Pricing Plans Grid */}
        <section className="w-full py-16 lg:py-24 px-4 sm:px-8 border-t border-white/10">
          <div className="max-w-[1405px] mx-auto space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#A48AFB]">
                TRANSPARENT PLANS
              </p>
              <h2
                className="text-[30px] sm:text-[42px] text-[#faf9f5] font-normal"
                style={{ fontFamily: "'Adamina', Georgia, serif" }}
              >
                Choose the Plan That Scales With You
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
              {PRICING_TIERS.map((tier) => (
                <div
                  key={tier.name}
                  className={`relative rounded-3xl p-7 flex flex-col justify-between gap-7 border transition-colors ${
                    tier.featured
                      ? 'bg-gradient-to-b from-[#171226] to-[#0a0a0f] border-[#A48AFB]/55 shadow-[0_0_40px_rgba(164,138,251,0.16)]'
                      : 'bg-[#0b0b10] border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-[22px] font-bold text-white">{tier.name}</h3>
                      {tier.featured && (
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-[#A48AFB]/20 text-[#C4B5FD] border border-[#A48AFB]/40">
                          Popular
                        </span>
                      )}
                    </div>
                    <p className="text-[13.5px] leading-relaxed text-white/65 min-h-[44px]">
                      {tier.tagline}
                    </p>
                    <div className="pt-1 pb-4 border-b border-white/10 flex items-baseline gap-1.5">
                      <span
                        className="text-[40px] text-white font-normal tracking-tight"
                        style={{ fontFamily: "'Adamina', Georgia, serif" }}
                      >
                        {tier.price}
                      </span>
                      <span className="text-[14px] text-white/55">{tier.period}</span>
                    </div>

                    <ul className="space-y-2.5">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-[13.5px] text-white/80">
                          <Check className="size-4 text-[#A48AFB] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate('/request-demo')}
                    className={`w-full py-3 px-4 rounded-full text-[14px] font-medium transition-all cursor-pointer ${
                      tier.featured
                        ? 'bg-[#7A5AF8] hover:bg-[#6948ea] text-white shadow-[0_0_24px_rgba(122,90,248,0.4)]'
                        : 'border border-white/20 bg-white/[0.04] hover:bg-white/[0.1] text-white'
                    }`}
                  >
                    Choose Plan
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Guarantees Strip */}
        <section className="w-full py-14 lg:py-20 px-4 sm:px-8 border-t border-white/10">
          <div className="max-w-[1405px] mx-auto">
            <HoverHighlightGrid className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {PLAN_GUARANTEES.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl bg-[#111111]/45 border border-white/[0.05] p-6 space-y-3"
                >
                  <div className="size-9 rounded-lg bg-[#16161a] border border-white/10 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <h3 className="text-[18px] font-semibold text-white">{item.title}</h3>
                  <p className="text-[14px] leading-[22px] text-white/70">{item.description}</p>
                </div>
              ))}
            </HoverHighlightGrid>
          </div>
        </section>

        {/* Stream Across Every Screen */}
        <DeviceLogos5D />

        {/* Synced Homepage CTA Section */}
        <CTASection />
      </div>
    </div>
  )
}
