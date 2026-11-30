import { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { LiquidMetalButton } from '@/components/ui/liquid-metal-button'
import { HoverHighlightGrid } from '@/components/ui/hover-highlight'
import { DeviceLogos5D } from '@/components/ui/visual-5d'
import { CTASection } from '@/pages/Home/components/CTASection'
import { RESOURCES_DATA, getResourceBySlug } from '@/data/resources'

export default function ResourcesPage() {
  const { slug } = useParams<{ slug?: string }>()
  const navigate = useNavigate()
  const activeResource = getResourceBySlug(slug) ?? RESOURCES_DATA[0]
  const isCatalogView = !slug

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [slug])

  const otherResources = RESOURCES_DATA.filter((r) => r.slug !== activeResource.slug)

  return (
    <div className="w-full bg-black text-[#faf9f5] overflow-x-hidden">
      <div className="max-w-[1920px] mx-auto relative">
        {/* Centered Hero Section (matching /products/video-hosting-cms) */}
        <section className="relative w-full bg-black min-h-[520px] sm:min-h-[600px] lg:min-h-[680px] flex items-center pt-[120px] sm:pt-[140px] pb-20 lg:pb-28 px-4 sm:px-8 overflow-hidden">
          <motion.img
            src="/ottfast-images/cms-hero-bg.jpg"
            alt=""
            animate={{ scale: [1.02, 1.06, 1.02] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full object-cover object-right opacity-90 pointer-events-none select-none"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black to-transparent pointer-events-none" />

          <motion.div
            key={isCatalogView ? 'resources-catalog' : activeResource.slug}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-[1405px] mx-auto"
          >
            <div className="max-w-4xl mx-auto text-center space-y-6 py-8 sm:py-16 lg:py-24">
              <h1
                className="text-[28px] xs:text-[36px] sm:text-[50px] lg:text-[62px] leading-[1.15] tracking-[-1.5px] sm:tracking-[-1.8px] text-[#faf9f5] font-normal break-words"
                style={{ fontFamily: "'Adamina', Georgia, serif" }}
              >
                {isCatalogView
                  ? 'OTTFast Resources, Docs & Learning Hub'
                  : activeResource.heroHeadline}
              </h1>
              <p className="text-[15px] sm:text-[18px] leading-[25px] sm:leading-[27px] text-[rgba(250,249,245,0.72)] max-w-2xl mx-auto">
                {isCatalogView
                  ? 'Everything you need to launch, customize, and scale your OTT streaming business—documentation, strategy articles, tutorials, and customer case studies.'
                  : activeResource.heroSummary}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-2">
                <LiquidMetalButton
                  label="Request Demo"
                  onClick={() => navigate('/request-demo')}
                />
                <Link
                  to={isCatalogView ? '/pricing' : activeResource.ctaHref}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] text-[14px] font-medium text-white transition-colors"
                >
                  <span>{isCatalogView ? 'View Pricing Plans' : activeResource.ctaLabel}</span>
                  <ArrowRight
                    className="size-4"
                    style={{ color: isCatalogView ? '#A48AFB' : activeResource.accentHex }}
                  />
                </Link>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Detail Content for Active Resource Tab */}
        {!isCatalogView && (
          <>
            {/* Key Metrics Strip */}
            <section className="w-full py-10 px-4 sm:px-8 border-t border-white/10">
              <div className="max-w-[1405px] mx-auto grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                {activeResource.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl bg-[#0b0b10] border border-white/10 px-4 sm:px-5 py-4"
                  >
                    <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-white/50">
                      {m.label}
                    </div>
                    <div className="text-[17px] font-semibold text-white mt-1">{m.value}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* Primary Resource Grid (Docs Categories / Blog Articles / Pillars / Case Studies) */}
            <section className="w-full py-14 lg:py-20 px-4 sm:px-8 border-t border-white/10">
              <div className="max-w-[1405px] mx-auto space-y-10">
                <div>
                  <p
                    className="text-[12px] font-bold uppercase tracking-[0.12em] mb-2"
                    style={{ color: activeResource.accentHex }}
                  >
                    {activeResource.tagline}
                  </p>
                  <h2
                    className="text-[30px] sm:text-[40px] text-[#faf9f5] font-normal"
                    style={{ fontFamily: "'Adamina', Georgia, serif" }}
                  >
                    {activeResource.highlightsTitle}
                  </h2>
                </div>

                <HoverHighlightGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {activeResource.highlights.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl bg-[#111111]/45 border border-white/[0.05] p-6 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div
                          className="size-9 rounded-lg bg-[#16161a] border border-white/10 flex items-center justify-center"
                          style={{ color: activeResource.accentHex }}
                        >
                          <CheckCircle2 className="size-4" />
                        </div>
                        {item.tag && (
                          <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-white/75">
                            {item.tag}
                          </span>
                        )}
                      </div>
                      <h3 className="text-[18px] font-semibold text-white">{item.title}</h3>
                      {item.meta && (
                        <div className="text-[12px] font-medium text-white/50">{item.meta}</div>
                      )}
                      <p className="text-[14px] leading-[22px] text-white/70">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </HoverHighlightGrid>
              </div>
            </section>

            {/* Deep Dive Section */}
            <section className="w-full py-14 lg:py-20 px-4 sm:px-8 border-t border-white/10">
              <div className="max-w-[1405px] mx-auto space-y-10">
                <div className="max-w-2xl space-y-2">
                  <h2
                    className="text-[28px] sm:text-[38px] text-[#faf9f5] font-normal"
                    style={{ fontFamily: "'Adamina', Georgia, serif" }}
                  >
                    {activeResource.deepDiveTitle}
                  </h2>
                  <p className="text-[15px] text-white/65">{activeResource.deepDiveSubtitle}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {activeResource.deepDiveItems.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl bg-[#0b0b10] border border-white/10 p-6 space-y-2.5"
                    >
                      {item.meta && (
                        <div
                          className="text-[11px] font-bold uppercase tracking-[0.1em]"
                          style={{ color: activeResource.accentHex }}
                        >
                          {item.meta}
                        </div>
                      )}
                      <h3 className="text-[18px] font-semibold text-white">{item.title}</h3>
                      <p className="text-[14px] leading-relaxed text-white/70">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {/* Stream Across Every Screen */}
        <DeviceLogos5D />

        {/* Resource Catalog / Explore Other Resources */}
        <section className="w-full py-16 lg:py-24 px-4 sm:px-8 border-t border-white/10">
          <div className="max-w-[1405px] mx-auto space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#A48AFB] mb-2">
                  {isCatalogView ? 'RESOURCE CENTER' : 'MORE RESOURCES'}
                </p>
                <h2
                  className="text-[30px] sm:text-[40px] text-[#faf9f5] font-normal"
                  style={{ fontFamily: "'Adamina', Georgia, serif" }}
                >
                  {isCatalogView ? 'Explore All OTTFast Resources' : 'Explore Other Resources'}
                </h2>
              </div>
              {!isCatalogView && (
                <Link
                  to="/resources"
                  className="inline-flex items-center gap-2 text-[14px] font-medium text-[#A48AFB] hover:text-white transition-colors"
                >
                  <span>View all 6 resources</span>
                  <ArrowRight className="size-4" />
                </Link>
              )}
            </div>

            <HoverHighlightGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {(isCatalogView ? RESOURCES_DATA : otherResources).map((res) => (
                <Link
                  key={res.slug}
                  to={`/resources/${res.slug}`}
                  className="group rounded-2xl bg-[#111111]/45 border border-white/[0.05] p-6 flex flex-col justify-between gap-4 transition-colors"
                >
                  <div className="space-y-2.5">
                    <div
                      className="text-[11px] font-bold uppercase tracking-[0.08em]"
                      style={{ color: res.accentHex }}
                    >
                      {res.tagline}
                    </div>
                    <h3 className="text-[19px] font-semibold text-white group-hover:text-[#A48AFB] transition-colors">
                      {res.title}
                    </h3>
                    <p className="text-[14px] text-white/70 leading-relaxed">
                      {res.shortDescription}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#A48AFB]">
                    Explore {res.title} <ArrowRight className="size-4" />
                  </span>
                </Link>
              ))}
            </HoverHighlightGrid>
          </div>
        </section>

        {/* Synced Homepage CTA Section */}
        <CTASection />
      </div>
    </div>
  )
}
