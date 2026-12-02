import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  CheckCircle2,
  Phone,
  Mail,
  Clock,
  Code2,
  Users,
  ShieldCheck,
  Headphones,
  CreditCard,
  TrendingUp,
  Award,
  Eye,
  Percent,
} from 'lucide-react'
import { LiquidMetalButton } from '@/components/ui/liquid-metal-button'
import { DeviceLogos5D } from '@/components/ui/visual-5d'
import { CTASection } from '@/pages/Home/components/CTASection'

const SALES_PILLARS = [
  {
    icon: Users,
    title: 'Team for Design & Development',
    description:
      'Dedicated engineering and UI/UX team assigned directly to your project to deliver bespoke applications on time.',
  },
  {
    icon: Code2,
    title: 'Completely Modifiable Software',
    description:
      'Full architectural freedom with extensible APIs, pluggable modules, and custom branding tailored to your brand identity.',
  },
  {
    icon: ShieldCheck,
    title: 'Complete Ownership',
    description:
      'Retain 100% intellectual property ownership of your streaming platform, client records, and subscriber data.',
  },
  {
    icon: Headphones,
    title: 'Post-Launch Assistance',
    description:
      'Continuous 24/7 technical monitoring, infrastructure scaling, automated updates, and guaranteed SLA response times.',
  },
  {
    icon: CreditCard,
    title: 'Cost of a One-Time License',
    description:
      'Transparent licensing with no hidden commissions, zero revenue share, and predictable cost projections.',
  },
]

const PERFORMANCE_METRICS = [
  { value: '200X', label: 'Revenue Growth', icon: TrendingUp },
  { value: '62%', label: 'Conversion Rate', icon: Percent },
  { value: '100M+', label: 'Total Views Streamed', icon: Eye },
  { value: '30%', label: 'Audience Retention Boost', icon: Award },
]

export default function ContactSalesPage() {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [interest, setInterest] = useState('ott-platform')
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
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#A48AFB]">
                CONTACT SALES • LET&apos;S TALK BUSINESS
              </p>
              <h1
                className="text-[28px] xs:text-[36px] sm:text-[50px] lg:text-[62px] leading-[1.15] tracking-[-1.5px] sm:tracking-[-1.8px] text-[#faf9f5] font-normal break-words"
                style={{ fontFamily: "'Adamina', Georgia, serif" }}
              >
                Contact Our Sales Team
              </h1>
              <p className="text-[15px] sm:text-[18px] leading-[25px] sm:leading-[27px] text-[rgba(250,249,245,0.72)] max-w-2xl mx-auto">
                We’d love to hear your ideas &amp; requirements. Fill out the form below, we will get in touch within 24 hours.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-2">
                <LiquidMetalButton
                  label="Talk to Sales"
                  onClick={() => {
                    document.getElementById('sales-form')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                />
                <Link
                  to="/pricing"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] text-[14px] font-medium text-white transition-colors"
                >
                  <span>Explore Pricing Tiers</span>
                  <ArrowRight className="size-4 text-[#A48AFB]" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Main Section: Left Sales Pillars & Stats | Right Inquiry Form */}
        <section id="sales-form" className="w-full py-16 lg:py-24 px-4 sm:px-8 border-t border-white/10">
          <div className="max-w-[1405px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left Column */}
            <div className="lg:col-span-6 space-y-10">
              <div className="space-y-4">
                <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#A48AFB]">
                  CUSTOM STREAMING ARCHITECTURE
                </p>
                <h2
                  className="text-[32px] sm:text-[42px] leading-[1.15] text-[#faf9f5] font-normal"
                  style={{ fontFamily: "'Adamina', Georgia, serif" }}
                >
                  Discover Your Business Success
                </h2>
                <p className="text-[15.5px] leading-relaxed text-white/70 max-w-xl">
                  Builds a highly scalable audio/video streaming platform with appropriate branding, marketing, and visual design tailored to your exact monetization roadmap.
                </p>
              </div>

              {/* Performance Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
                {PERFORMANCE_METRICS.map((stat) => (
                  <div
                    key={stat.label}
                    className="p-4 rounded-xl bg-white/[0.03] border border-white/10 text-center space-y-1"
                  >
                    <div className="text-[24px] sm:text-[28px] font-bold text-[#A48AFB] font-mono">
                      {stat.value}
                    </div>
                    <div className="text-[12px] text-white/60 leading-snug">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Sales Pillars */}
              <div className="space-y-4 pt-4">
                <h3 className="text-[18px] font-semibold text-white/90">
                  Why Leading Broadcasters Choose OTTFast
                </h3>
                <div className="space-y-3.5">
                  {SALES_PILLARS.map((p) => (
                    <div
                      key={p.title}
                      className="p-4 rounded-xl bg-white/[0.02] border border-white/10 flex items-start gap-4 hover:border-white/20 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-lg bg-[#A48AFB]/10 border border-[#A48AFB]/20 flex items-center justify-center shrink-0 text-[#A48AFB]">
                        <p.icon className="size-5" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-[15px] font-medium text-white">{p.title}</h4>
                        <p className="text-[13.5px] text-white/60 leading-relaxed">
                          {p.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Direct Support & Operating Hours */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-white/[0.04] to-white/[0.01] border border-white/10 space-y-4">
                <h4 className="text-[16px] font-bold text-white">Direct Contacts &amp; Hours</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[14px]">
                  <div className="flex items-start gap-3 text-white/80">
                    <Phone className="size-4 text-[#A48AFB] mt-1 shrink-0" />
                    <div className="space-y-0.5">
                      <p>India: <a href="tel:+919310327900" className="hover:text-white transition-colors">+91 93103 27900</a></p>
                      <p>USA: <a href="tel:+14158004936" className="hover:text-white transition-colors">+1(415)800-4936</a></p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 text-white/80">
                    <Mail className="size-4 text-[#A48AFB] mt-1 shrink-0" />
                    <div>
                      <p className="text-white/50 text-xs">Direct Email</p>
                      <a href="mailto:hello@ottfast.com" className="hover:text-white transition-colors">hello@ottfast.com</a>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 pt-2 text-[13px] text-white/60 border-t border-white/10">
                  <Clock className="size-4 text-[#A48AFB] shrink-0" />
                  <span>Work Hours: Monday to Friday: 7AM - 7PM | Weekend: 10AM - 5PM</span>
                </div>
              </div>

              {/* Happy Customers Banner */}
              <div className="space-y-3 pt-2">
                <p className="text-[13px] font-semibold text-white/70 uppercase tracking-wider">
                  Join with our happy customers
                </p>
                <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-xl max-w-md">
                  <img
                    src="/ottfast-images/happy-customers-logos.png"
                    alt="Happy Customers - Hot One, OTT, NTV"
                    className="w-full h-auto object-contain"
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Inquiry Form Card */}
            <div className="lg:col-span-6">
              <div className="sticky top-28 p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-white/[0.06] to-white/[0.02] border border-white/10 backdrop-blur-xl shadow-2xl space-y-6">
                <div>
                  <h3
                    className="text-[26px] sm:text-[30px] text-white font-normal mb-2"
                    style={{ fontFamily: "'Adamina', Georgia, serif" }}
                  >
                    Send Us an Inquiry
                  </h3>
                  <p className="text-[14px] text-white/60">
                    Provide your requirements and our enterprise solutions architect will respond within 24 hours.
                  </p>
                </div>

                {submitted ? (
                  <div className="py-12 px-6 rounded-xl bg-white/[0.04] border border-[#A48AFB]/30 text-center space-y-4">
                    <CheckCircle2 className="size-12 text-[#A48AFB] mx-auto animate-bounce" />
                    <h4 className="text-[20px] font-bold text-white">Inquiry Received!</h4>
                    <p className="text-[14px] text-white/70 max-w-sm mx-auto">
                      Thank you, {firstName || 'there'}! Our enterprise sales specialist will reach out to you at {email || 'your email'} shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="text-xs text-[#A48AFB] hover:underline"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[13px] font-medium text-white/80">First Name *</label>
                        <input
                          type="text"
                          required
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          placeholder="John"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-white placeholder-white/30 text-[14px] focus:outline-none focus:border-[#A48AFB]"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[13px] font-medium text-white/80">Last Name *</label>
                        <input
                          type="text"
                          required
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          placeholder="Doe"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-white placeholder-white/30 text-[14px] focus:outline-none focus:border-[#A48AFB]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[13px] font-medium text-white/80">Business Email *</label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="john@company.com"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-white placeholder-white/30 text-[14px] focus:outline-none focus:border-[#A48AFB]"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[13px] font-medium text-white/80">Phone Number *</label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+1 (555) 000-0000"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-white placeholder-white/30 text-[14px] focus:outline-none focus:border-[#A48AFB]"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[13px] font-medium text-white/80">Company / Organization *</label>
                      <input
                        type="text"
                        required
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Acme Media Networks"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-white placeholder-white/30 text-[14px] focus:outline-none focus:border-[#A48AFB]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[13px] font-medium text-white/80">Primary Area of Interest</label>
                      <select
                        value={interest}
                        onChange={(e) => setInterest(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black/70 border border-white/15 text-white text-[14px] focus:outline-none focus:border-[#A48AFB]"
                      >
                        <option value="ott-platform" className="bg-[#121217]">White-Label OTT Platform</option>
                        <option value="video-hosting-cms" className="bg-[#121217]">Video Hosting &amp; CMS</option>
                        <option value="iptv-infra" className="bg-[#121217]">IPTV &amp; Broadcast Infrastructure</option>
                        <option value="smart-tv" className="bg-[#121217]">Smart TV &amp; Connected TV Apps</option>
                        <option value="lms" className="bg-[#121217]">LMS (Learning Management System)</option>
                        <option value="appointment-app" className="bg-[#121217]">Appointment &amp; Consultation Booking App</option>
                        <option value="club-booking-app" className="bg-[#121217]">Club &amp; Facility Booking App</option>
                        <option value="custom-solution" className="bg-[#121217]">Other / Custom Architecture</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[13px] font-medium text-white/80">Project Scope &amp; Requirements</label>
                      <textarea
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about your audience size, target launch date, and desired features..."
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-white placeholder-white/30 text-[14px] focus:outline-none focus:border-[#A48AFB] resize-none"
                      />
                    </div>

                    <div className="pt-2">
                      <LiquidMetalButton
                        label="Submit Sales Inquiry"
                        type="submit"
                        width={240}
                      />
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* DeviceLogos5D Section */}
        <DeviceLogos5D />

        {/* Global CTA */}
        <CTASection />
      </div>
    </div>
  )
}
