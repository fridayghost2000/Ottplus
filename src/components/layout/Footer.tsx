import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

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
const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5 shrink-0">
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
  </svg>
)
const EmailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5 shrink-0">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
  </svg>
)

/* ─── Link data ─── */
const usefulLinks = [
  { label: 'Home', to: '/' },
  { label: 'Blog', to: '/resources/blog' },
  { label: 'Contact Sales', to: '/request-demo' },
  { label: 'Request Demo', to: '/request-demo' },
]

const industries = [
  { label: 'Broadcast & Media', to: '/industries/broadcast-media' },
  { label: 'Education & e-Learning', to: '/industries/education-e-learning' },
  { label: 'Filmmakers', to: '/industries/filmmakers' },
  { label: 'Enterprise', to: '/industries/enterprise' },
  { label: 'Fitness', to: '/industries/fitness' },
  { label: 'Sports', to: '/industries/sports' },
  { label: 'Religious', to: '/industries/religious' },
  { label: 'Youtubers', to: '/industries/youtubers' },
]

const services = [
  { label: 'SmartTV', to: '/products/smart-tv' },
  { label: 'HbbTV', to: '/products/hbbtv' },
  { label: 'IPTV for Governments', to: '/products/iptv' },
  { label: 'IPTV for Broadcast/satellite', to: '/products/iptv' },
  { label: 'IPTV for MSOs / ISPs', to: '/products/iptv' },
  { label: 'IPTV for Operators', to: '/products/iptv' },
  { label: 'IPTV for Content Owners/Syndicators', to: '/products/iptv' },
]

const uxdlabProducts = [
  'Appointment app',
  'LMS',
  'Club Booking App',
]

const socialLinks = [
  { icon: FacebookIcon, href: 'https://facebook.com/ottfast', label: 'Facebook' },
  { icon: InstagramIcon, href: 'https://instagram.com/ottfast', label: 'Instagram' },
  { icon: LinkedInIcon, href: 'https://linkedin.com/company/ottfast', label: 'LinkedIn' },
  { icon: YouTubeIcon, href: 'https://youtube.com/@ottfast', label: 'YouTube' },
]

/* ─── Footer Component ─── */
export function Footer() {
  return (
    <footer className="relative w-full bg-[#0a0a0f] text-[#faf9f5] overflow-hidden">
      {/* ── Ambient purple glow blobs ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
        <div
          className="absolute blur-[120px] w-[800px] h-[800px] -right-[200px] -bottom-[200px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, rgb(147, 51, 234) 0%, transparent 70%)' }}
        />
        <div
          className="absolute blur-[100px] w-[600px] h-[600px] left-[20%] -top-[100px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, rgb(139, 92, 246) 0%, transparent 70%)' }}
        />
      </div>

      <div className="relative z-10 max-w-[1488px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* ══════════════════════════════════════════════════════
            TOP ROW: Contact Info + Social Icons
           ══════════════════════════════════════════════════════ */}
        <div className="pt-16 pb-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-white/10">
          {/* Contact Info */}
          <div className="flex flex-col sm:flex-row gap-8">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#8b8a88] mb-1 block">Contact</span>
              <a href="mailto:hello@ottfast.com" className="text-[15px] text-white/90 hover:text-white transition-colors">
                hello@ottfast.com
              </a>
            </div>
            <div>
              <span className="text-xs uppercase tracking-widest text-[#8b8a88] mb-1 block">Support</span>
              <a href="tel:+919310327900" className="text-[15px] text-white/90 hover:text-white transition-colors">
                +91 93103 27900
              </a>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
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
        <div className="py-14 flex flex-col lg:flex-row gap-14 lg:gap-8">
          {/* ── Left side: Nav columns ── */}
          <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 lg:gap-6">
            {/* Products of UXDLAB */}
            <div>
              <h4 className="text-[15px] font-bold text-white mb-5 tracking-tight">Products of UXDLAB</h4>
              <ul className="space-y-3 text-[14px] text-[#8b8a88]">
                {uxdlabProducts.map((p) => (
                  <li key={p}>
                    <span className="hover:text-white/70 transition-colors cursor-default">{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Useful Links */}
            <div>
              <h4 className="text-[15px] font-bold text-white mb-5 tracking-tight">Useful Links</h4>
              <ul className="space-y-3 text-[14px] text-[#8b8a88]">
                {usefulLinks.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="hover:text-white transition-colors">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Industries */}
            <div>
              <h4 className="text-[15px] font-bold text-white mb-5 tracking-tight">Industries</h4>
              <ul className="space-y-3 text-[14px] text-[#8b8a88]">
                {industries.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="hover:text-white transition-colors">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-[15px] font-bold text-white mb-5 tracking-tight">Services</h4>
              <ul className="space-y-3 text-[14px] text-[#8b8a88]">
                {services.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="hover:text-white transition-colors">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Us */}
            <div>
              <h4 className="text-[15px] font-bold text-white mb-5 tracking-tight">Contact us</h4>
              <div className="space-y-4 text-[14px] text-[#8b8a88]">
                {/* Phone numbers */}
                <div className="flex items-start gap-2.5">
                  <PhoneIcon />
                  <div className="space-y-1">
                    <p>India: <a href="tel:+919310327900" className="hover:text-white transition-colors">+91 93103 27900</a></p>
                    <p>USA: <a href="tel:+14158004936" className="hover:text-white transition-colors">+1(415)800-4936</a></p>
                  </div>
                </div>
                {/* Email */}
                <div className="flex items-start gap-2.5">
                  <EmailIcon />
                  <div>
                    <p>Email:</p>
                    <a href="mailto:hello@ottfast.com" className="hover:text-white transition-colors">hello@ottfast.com</a>
                  </div>
                </div>
                {/* Social Icons (mobile-friendly repeat) */}
                <div className="pt-2">
                  <p className="text-white/60 text-[13px] mb-2.5">Social</p>
                  <div className="flex items-center gap-3">
                    {socialLinks.map((s) => (
                      <a
                        key={`contact-${s.label}`}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        className="text-white/50 hover:text-white transition-colors"
                      >
                        <s.icon />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Right side: 3D Sculpture + CTA Card ── */}
          <div className="lg:w-[380px] xl:w-[420px] shrink-0 flex flex-col items-center justify-center relative">
            {/* Purple glow behind the sculpture */}
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] rounded-full blur-[80px] opacity-30 pointer-events-none"
              style={{ background: 'radial-gradient(circle, rgb(147, 51, 234) 0%, transparent 70%)' }}
            />

            {/* Floating 3D Sculpture */}
            <motion.div
              className="relative w-[260px] h-[220px] mb-6"
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <img
                src="/ottfast-images/footer-3d-sculpture.png"
                alt=""
                className="w-full h-full object-contain drop-shadow-[0_8px_32px_rgba(139,92,246,0.4)]"
                loading="lazy"
              />
            </motion.div>

            {/* CTA Card */}
            <div className="relative w-full max-w-[340px] rounded-2xl bg-gradient-to-br from-white/[0.06] to-white/[0.02] border border-white/10 backdrop-blur-sm p-6 text-center">
              <h3
                className="text-[22px] leading-tight text-white mb-3"
                style={{ fontFamily: "'Adamina', Georgia, serif" }}
              >
                Launch your OTT platform today
              </h3>
              <p className="text-[13.5px] text-[#8b8a88] mb-5 leading-relaxed">
                Stream, monetize & grow with the most powerful white-label OTT solution.
              </p>
              <Link
                to="/request-demo"
                className="inline-flex items-center gap-2 bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-[14px] font-medium px-6 py-2.5 rounded-full transition-colors"
              >
                Discover the advantage
                <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 -rotate-45">
                  <path fillRule="evenodd" d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z" clipRule="evenodd" />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════════════════════
            BOTTOM BAR: Copyright + Legal
           ══════════════════════════════════════════════════════ */}
        <div className="py-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13.5px] text-[#8b8a88]">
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
