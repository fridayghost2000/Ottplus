import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LiquidMetalButton } from '../ui/liquid-metal-button'

/* ─── Social Icon SVGs (inline for crisp rendering) ─── */
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
)
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
)
const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)
const YouTubeIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
)

/* ─── Link data (sorted shortest to longest) ─── */
const usefulLinks = [
  { label: 'LMS', to: '/products/lms' },
  { label: 'Home', to: '/' },
  { label: 'Blog', to: '/resources/blog' },
  { label: 'Request Demo', to: '/request-demo' },
  { label: 'Contact Sales', to: '/contact-sales' },
  { label: 'Appointment app', to: '/products/appointment-app' },
  { label: 'Club Booking App', to: '/products/club-booking-app' },
]

const industries = [
  { label: 'Sports', to: '/industries/sports' },
  { label: 'Fitness', to: '/industries/fitness' },
  { label: 'Religious', to: '/industries/religious' },
  { label: 'Youtubers', to: '/industries/youtubers' },
  { label: 'Enterprise', to: '/industries/enterprise' },
  { label: 'Filmmakers', to: '/industries/filmmakers' },
  { label: 'Broadcast & Media', to: '/industries/broadcast-media' },
  { label: 'Education & e-Learning', to: '/industries/education-e-learning' },
]

const services = [
  { label: 'HbbTV', to: '/products/hbbtv' },
  { label: 'SmartTV', to: '/products/smart-tv' },
  { label: 'IPTV for Operators', to: '/products/iptv-for-operators' },
  { label: 'IPTV for MSOs / ISPs', to: '/products/iptv-for-msos-isps' },
  { label: 'IPTV for Governments', to: '/products/iptv-for-governments' },
  { label: 'IPTV for Broadcast/satellite', to: '/products/iptv-for-broadcast-satellite' },
  { label: 'IPTV for Content Owners/Syndicators', to: '/products/iptv-for-content-owners-syndicators' },
]

const socialLinks = [
  { icon: FacebookIcon, href: 'https://facebook.com/ottfast', label: 'Facebook' },
  { icon: InstagramIcon, href: 'https://instagram.com/ottfast', label: 'Instagram' },
  { icon: LinkedInIcon, href: 'https://linkedin.com/company/ottfast', label: 'LinkedIn' },
  { icon: YouTubeIcon, href: 'https://youtube.com/@ottfast', label: 'YouTube' },
]

/* ─── Footer Component ─── */
export function Footer() {
  const navigate = useNavigate()

  return (
    <footer className="relative w-full bg-black text-[#faf9f5] border-t border-white/10 overflow-hidden">
      {/* Ambient Multi-Color Gradient Glows (matching Figma node 2:4657) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none opacity-80 z-0">
        {/* Purple / Magenta Glow Blob on Left */}
        <div
          className="absolute blur-[85px] h-[1140px] -left-[186px] -top-[120px] w-[1663px] rounded-full opacity-30"
          style={{
            backgroundImage:
              'linear-gradient(138.2deg, rgb(147, 51, 234) 0%, rgb(176, 72, 255) 50%, rgb(176, 72, 255) 100%)',
          }}
        />
        {/* Cyan / Blue Glow Blob on Right */}
        <div
          className="absolute blur-[75px] h-[1246px] left-[780px] -top-[180px] w-[1467px] rounded-full opacity-25 bg-gradient-to-r from-[#3b82f6] to-[#2dd4bf]"
        />
        {/* Amber / Orange Warm Glow Blob */}
        <div
          className="absolute blur-[65px] h-[209px] -left-[95px] top-[30px] w-[526px] rounded-full opacity-20 bg-gradient-to-r from-[#fbbf24] to-[#f97316]"
        />
      </div>

      <div className="relative z-10 max-w-[1488px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* ══════════════════════════════════════════════════════
            TOP ROW: Contact Info + Social Icons
           ══════════════════════════════════════════════════════ */}
        <div className="pt-12 pb-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-white/10">
          {/* Contact Info */}
          <div className="flex flex-col sm:flex-row gap-8 sm:gap-16 lg:gap-24">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#8b8a88] mb-1.5 block">Contact</span>
              <a href="mailto:hello@ottfast.com" className="text-[15px] text-white/90 hover:text-white transition-colors">
                hello@ottfast.com
              </a>
            </div>
            <div>
              <span className="text-xs uppercase tracking-widest text-[#8b8a88] mb-1.5 block">Support</span>
              <div className="flex flex-col gap-1.5 text-[15px] text-white/90">
                <a href="tel:+919310327900" className="hover:text-white transition-colors">
                  India: +91 93103 27900
                </a>
                <a href="tel:+14158004936" className="hover:text-white transition-colors">
                  USA: +1(415)800-4936
                </a>
              </div>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4 md:mr-10 lg:mr-16">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="text-white/60 hover:text-white transition-colors"
              >
                <s.icon />
              </a>
            ))}
          </div>
        </div>

        {/* ══════════════════════════════════════════════════════
            MIDDLE: Nav Columns (left ~60%) + 3D CTA (right ~40%)
           ══════════════════════════════════════════════════════ */}
        <div className="py-10 sm:py-12 flex flex-col lg:flex-row items-start justify-between gap-12 lg:gap-10">
          {/* ── Left side: Nav columns ── */}
          <div className="flex flex-wrap gap-x-8 sm:gap-x-14 lg:gap-x-16 gap-y-8">
            {/* Useful Links */}
            <div>
              <h4 className="text-[15.5px] font-bold text-white mb-4 tracking-tight">Useful Links</h4>
              <ul className="space-y-2.5 text-[14.5px] text-[#8b8a88]">
                {usefulLinks.map((l) => (
                  <li key={l.label}>
                    {l.to ? (
                      <Link to={l.to} className="hover:text-white transition-colors">{l.label}</Link>
                    ) : (
                      <span className="hover:text-white/70 transition-colors cursor-default">{l.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Industries */}
            <div>
              <h4 className="text-[15.5px] font-bold text-white mb-4 tracking-tight">Industries</h4>
              <ul className="space-y-2.5 text-[14.5px] text-[#8b8a88]">
                {industries.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="hover:text-white transition-colors">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-[15.5px] font-bold text-white mb-4 tracking-tight">Services</h4>
              <ul className="space-y-2.5 text-[14.5px] text-[#8b8a88]">
                {services.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="hover:text-white transition-colors">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ── Right side: 3D Sculpture + CTA Card ── */}
          <div className="w-full lg:w-[480px] xl:w-[520px] shrink-0 flex flex-col items-center justify-center relative">
            {/* Floating 3D Sculpture (overlapping top of CTA card like premiercs.com) */}
            <motion.div
              className="relative z-10 w-[220px] sm:w-[275px] h-[180px] sm:h-[220px] -mb-12 sm:-mb-16 cursor-default"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <img
                src="/ottfast-images/footer-3d-sculpture 1.png"
                alt="3D Sculpture"
                className="w-full h-full object-contain transition-transform duration-500 ease-out hover:scale-108"
                loading="lazy"
              />
            </motion.div>

            {/* CTA Card */}
            <div className="relative w-full max-w-[460px] rounded-2xl bg-[#050507] border border-white/10 pt-16 sm:pt-20 pb-7 sm:pb-8 px-6 sm:px-8 text-left shadow-2xl">
              <h3
                className="text-[21px] sm:text-[25px] leading-snug text-white mb-5"
                style={{ fontFamily: "'Adamina', Georgia, serif" }}
              >
                Launch your OTT platform today
              </h3>
              <LiquidMetalButton
                label="Discover the advantage"
                width={220}
                onClick={() => navigate('/request-demo')}
              />
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════════════════════
            BOTTOM BAR: Copyright + Legal
           ══════════════════════════════════════════════════════ */}
        <div className="py-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13.5px] text-[#8b8a88]">
          <p>© 2026 OTTFast Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
