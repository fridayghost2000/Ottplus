import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Mail, MapPin, Clock } from 'lucide-react'
import { LiquidMetalButton } from '@/components/ui/liquid-metal-button'
import { DeviceLogos5D } from '@/components/ui/visual-5d'
import { CTASection } from '@/pages/Home/components/CTASection'

const DEMO_HIGHLIGHTS = [
  'Exceptionally Protected & Expandable',
  'Control your platform completely',
  'Completely Modifiable Solution',
  'Any Third-Party Services Integration',
  'HLS-Enabled Built-In Video Player',
  'Multiple Monetization Models',
  'No Downtime, Free Migration',
]

export default function RequestDemoPage() {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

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

          <div className="relative z-10 w-full max-w-[1405px] mx-auto">
            <div className="max-w-4xl mx-auto text-center space-y-6 py-10 sm:py-16 lg:py-24">
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#A48AFB]">
                REQUEST DEMO • CONTACT SALES
              </p>
              <h1
                className="text-[38px] sm:text-[52px] lg:text-[62px] leading-[1.12] tracking-[-1.8px] text-[#faf9f5] font-normal"
                style={{ fontFamily: "'Adamina', Georgia, serif" }}
              >
                View a Brief Product Demo
              </h1>
              <p className="text-[16px] sm:text-[18px] leading-[27px] text-[rgba(250,249,245,0.72)] max-w-2xl mx-auto">
                Fill out this form, we’ll contact you to schedule your live demo.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                <LiquidMetalButton
                  label="Schedule Live Demo"
                  onClick={() => {
                    document.getElementById('demo-form')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                />
                <Link
                  to="/pricing"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] text-[14px] font-medium text-white transition-colors"
                >
                  <span>View Pricing Plans</span>
                  <ArrowRight className="size-4 text-[#A48AFB]" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content: Left Business Success & Happy Customers | Right Demo Form */}
        <section id="demo-form" className="w-full py-16 lg:py-24 px-4 sm:px-8 border-t border-white/10">
          <div className="max-w-[1405px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left Column: Discover Your Business Success + Happy Customers */}
            <div className="lg:col-span-6 space-y-10">
              <div className="space-y-4">
                <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#A48AFB]">
                  WHY OTTFAST
                </p>
                <h2
                  className="text-[32px] sm:text-[42px] leading-[1.15] text-[#faf9f5] font-normal"
                  style={{ fontFamily: "'Adamina', Georgia, serif" }}
                >
                  Discover Your Business Success
                </h2>
                <p className="text-[15.5px] leading-relaxed text-white/70 max-w-xl">
                  Launch a fully customized, enterprise-grade OTT streaming platform with zero
                  revenue share, built-in Multi-DRM security, and effortless migration.
                </p>
              </div>

              {/* 7 Key Guarantees from ottfast.com/request-demo */}
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {DEMO_HIGHLIGHTS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-2xl bg-[#0b0b10] border border-white/10 px-4 py-3.5"
                  >
                    <CheckCircle2 className="size-5 text-[#A48AFB] shrink-0 mt-0.5" />
                    <span className="text-[14.5px] font-medium text-white/90">{item}</span>
                  </li>
                ))}
              </ul>

              {/* Join with our happy customers */}
              <div className="rounded-3xl bg-[#0b0b10] border border-white/10 p-6 sm:p-7 space-y-4">
                <h3 className="text-[18px] font-semibold text-white">
                  Join with our happy customers
                </h3>
                <div className="rounded-2xl bg-white px-5 py-4 flex items-center justify-center">
                  <img
                    src="/ottfast-images/happy-customers-logos.png"
                    alt="OTTFast Happy Customers - Hot One, NTV and partners"
                    className="w-full max-w-[460px] h-auto object-contain"
                  />
                </div>
              </div>

              {/* Office & Support Hours */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13.5px] text-white/70">
                <div className="rounded-2xl bg-[#0b0b10] border border-white/10 p-4 flex items-start gap-3">
                  <MapPin className="size-4 text-[#A48AFB] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">Address</div>
                    <div>304 North Cardinal St. Dorchester Center, MA 02124</div>
                  </div>
                </div>
                <div className="rounded-2xl bg-[#0b0b10] border border-white/10 p-4 flex items-start gap-3">
                  <Clock className="size-4 text-[#A48AFB] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">Work Hours</div>
                    <div>Mon–Fri: 7AM – 7PM • Weekend: 10AM – 5PM</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Request Demo / Contact Sales Form */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-[#0b0b10] border border-white/15 p-7 sm:p-10 shadow-[0_0_50px_rgba(122,90,248,0.12)]">
                {submitted ? (
                  <div className="py-12 text-center space-y-5">
                    <div className="size-14 rounded-full bg-[#A48AFB]/15 border border-[#A48AFB]/40 text-[#A48AFB] flex items-center justify-center mx-auto">
                      <Mail className="size-6" />
                    </div>
                    <h3
                      className="text-[28px] text-white font-normal"
                      style={{ fontFamily: "'Adamina', Georgia, serif" }}
                    >
                      Demo Request Received
                    </h3>
                    <p className="text-[15px] text-white/70 max-w-md mx-auto">
                      Thank you{firstName ? `, ${firstName}` : ''}! Our OTT solutions team will
                      reach out to <span className="text-white">{email}</span> shortly to schedule
                      your live product demo.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false)
                        setFirstName('')
                        setLastName('')
                        setPhone('')
                        setEmail('')
                        setMessage('')
                      }}
                      className="px-6 py-2.5 rounded-full border border-white/20 bg-white/[0.04] hover:bg-white/[0.1] text-[14px] font-medium text-white transition-all cursor-pointer"
                    >
                      Submit Another Request
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-1.5">
                      <h3 className="text-[22px] font-semibold text-white">
                        Schedule Your Live Demo
                      </h3>
                      <p className="text-[14px] text-white/60">
                        Tell us about your streaming goals and our sales engineers will tailor a
                        walkthrough for your team.
                      </p>
                    </div>

                    {/* Name * (First + Last) */}
                    <div className="space-y-2">
                      <label className="block text-[13.5px] font-medium text-white/85">
                        Name <span className="text-[#A48AFB]">*</span>
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <input
                          type="text"
                          required
                          placeholder="First"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          className="w-full rounded-xl bg-black/70 border border-white/15 px-4 py-3 text-[14.5px] text-white placeholder:text-white/35 focus:outline-none focus:border-[#A48AFB] transition-colors"
                        />
                        <input
                          type="text"
                          required
                          placeholder="Last"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          className="w-full rounded-xl bg-black/70 border border-white/15 px-4 py-3 text-[14.5px] text-white placeholder:text-white/35 focus:outline-none focus:border-[#A48AFB] transition-colors"
                        />
                      </div>
                    </div>

                    {/* Phone Number * */}
                    <div className="space-y-2">
                      <label
                        htmlFor="demo-phone"
                        className="block text-[13.5px] font-medium text-white/85"
                      >
                        Phone Number <span className="text-[#A48AFB]">*</span>
                      </label>
                      <input
                        id="demo-phone"
                        type="tel"
                        required
                        placeholder="+1 (555) 000-0000"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-xl bg-black/70 border border-white/15 px-4 py-3 text-[14.5px] text-white placeholder:text-white/35 focus:outline-none focus:border-[#A48AFB] transition-colors"
                      />
                    </div>

                    {/* Email * */}
                    <div className="space-y-2">
                      <label
                        htmlFor="demo-email"
                        className="block text-[13.5px] font-medium text-white/85"
                      >
                        Email <span className="text-[#A48AFB]">*</span>
                      </label>
                      <input
                        id="demo-email"
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-xl bg-black/70 border border-white/15 px-4 py-3 text-[14.5px] text-white placeholder:text-white/35 focus:outline-none focus:border-[#A48AFB] transition-colors"
                      />
                    </div>

                    {/* Comment or Message */}
                    <div className="space-y-2">
                      <label
                        htmlFor="demo-message"
                        className="block text-[13.5px] font-medium text-white/85"
                      >
                        Comment or Message
                      </label>
                      <textarea
                        id="demo-message"
                        rows={4}
                        placeholder="Tell us about your target platforms (Web, Mobile, Smart TV, IPTV) and expected audience..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full rounded-xl bg-black/70 border border-white/15 px-4 py-3 text-[14.5px] text-white placeholder:text-white/35 focus:outline-none focus:border-[#A48AFB] transition-colors resize-y"
                      />
                    </div>

                    <div className="pt-1">
                      <LiquidMetalButton
                        label="Submit"
                        type="submit"
                      />
                    </div>
                  </form>
                )}
              </div>
            </div>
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
