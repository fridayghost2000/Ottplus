export interface ResourceSectionItem {
  title: string
  description: string
  tag?: string
  meta?: string
}

export interface ResourceMetric {
  label: string
  value: string
}

export interface ResourcePageData {
  slug: string
  title: string
  tagline: string
  shortDescription: string
  heroHeadline: string
  heroSummary: string
  accentHex: string
  glowRgba: string
  ctaLabel: string
  ctaHref: string
  metrics: ResourceMetric[]
  highlightsTitle: string
  highlights: ResourceSectionItem[]
  deepDiveTitle: string
  deepDiveSubtitle: string
  deepDiveItems: ResourceSectionItem[]
}

export const RESOURCES_DATA: ResourcePageData[] = [
  {
    slug: 'docs',
    title: 'Docs',
    tagline: 'OTTFast DOCUMENTATION',
    shortDescription:
      'Step-by-step platform guides covering User Management, Media Management, Live Streaming, Monetization, Player Settings, and Mobile Apps.',
    heroHeadline: 'OTTFast Platform Documentation & Guides',
    heroSummary:
      'Everything you need to configure your white-label OTT platform—from media ingest, series organization, and live broadcast management to DRM, player settings, and native mobile apps.',
    accentHex: '#38BDF8',
    glowRgba: 'rgba(56, 189, 248, 0.38)',
    ctaLabel: 'Explore Platform Features',
    ctaHref: '/#platform',
    metrics: [
      { label: 'Core Modules', value: '12 Categories' },
      { label: 'Setup Model', value: 'No-Code + APIs' },
      { label: 'Hosting', value: 'Cloud & On-Premise' },
      { label: 'Support', value: '24/7 Ticketing & SLA' },
    ],
    highlightsTitle: 'Documentation Categories',
    highlights: [
      {
        title: 'Introduction & Quick Start',
        tag: '01',
        description:
          'Get started with your OTTFast workspace, configure custom domains, and connect your brand identity across web, mobile, and Smart TV.',
      },
      {
        title: 'User & Admin Management',
        tag: '02',
        description:
          'Configure subscriber accounts, role-based admin access, concurrent stream limits, and SSO or email authentication flows.',
      },
      {
        title: 'Media Management & Transcoding',
        tag: '03',
        description:
          'Upload raw MP4, MOV, or MXF files, automate adaptive bitrate encoding, and manage cloud or on-premise storage.',
      },
      {
        title: 'Category, Genre & Series',
        tag: '04',
        description:
          'Structure your catalog with multi-level categories, genres, episodic seasons, trailers, and localized audio language tracks.',
      },
      {
        title: 'Cast, Crew & Metadata',
        tag: '05',
        description:
          'Enrich every title with cast and crew profiles, synopsis, age ratings, SEO metadata, and custom poster artwork.',
      },
      {
        title: 'Live Management & Playout',
        tag: '06',
        description:
          'Schedule live RTMP/SRT broadcasts, configure 24/7 linear channels, manage EPG guides, and enable instant DVR catch-up.',
      },
      {
        title: 'Monetization & Gateways',
        tag: '07',
        description:
          'Set up SVOD plans, TVOD rentals, PPV live tickets, AVOD VAST/VMAP ad tags, promo coupons, and zero-commission payouts.',
      },
      {
        title: 'Player Settings & Mobile Apps',
        tag: '08',
        description:
          'Customize the HTML5 player UI, subtitle tracks, DRM protection, and publish native iOS, Android, Roku, Apple TV, and Tizen apps.',
      },
    ],
    deepDiveTitle: 'Architecture & Integration Guides',
    deepDiveSubtitle:
      'Built for rapid launch with visual designers and flexible APIs for enterprise engineering teams.',
    deepDiveItems: [
      {
        title: 'Visual Designer for Web & Mobile',
        meta: 'No-Code',
        description:
          'Customize home carousels, hero banners, typography, and dark/light themes in real time without writing frontend code.',
      },
      {
        title: 'Multi-DRM & Token Security',
        meta: 'Security',
        description:
          'Enable Widevine, FairPlay, and PlayReady encryption alongside signed playback URLs and country-level geo-fencing.',
      },
      {
        title: 'Third-Party Integrations & Webhooks',
        meta: 'Developer',
        description:
          'Connect external CRMs, analytics tools, and payment processors via REST APIs and real-time event webhooks.',
      },
    ],
  },
  {
    slug: 'why-ottfast',
    title: 'Why OTTFast',
    tagline: 'ESTABLISH • EXPAND • ENGAGE',
    shortDescription:
      'Discover why broadcasters, filmmakers, educators, and enterprises choose OTTFast for 0% commission and 100% modifiable OTT delivery.',
    heroHeadline: 'Flexibility At Its Best. 100% Modifiable OTT.',
    heroSummary:
      'OTTFast combines PowerStream live broadcasting, Captivate VOD management, zero-commission monetization, and AI-driven viewer engagement in one unified platform.',
    accentHex: '#A48AFB',
    glowRgba: 'rgba(164, 138, 251, 0.38)',
    ctaLabel: 'View Pricing Plans',
    ctaHref: '/pricing',
    metrics: [
      { label: 'Revenue Share', value: '0% Commission' },
      { label: 'Customization', value: '100% Modifiable' },
      { label: 'Streaming', value: 'PowerStream & Captivate' },
      { label: 'Global Reach', value: 'Web, Mobile & TV' },
    ],
    highlightsTitle: 'The Three Pillars of OTTFast',
    highlights: [
      {
        title: '01. Establish Your Platform',
        tag: 'Establish',
        description:
          'Launch your personalized, white-labeled video streaming website and apps with proven launch strategies and zero revenue split.',
      },
      {
        title: '02. Expand Without Limits',
        tag: 'Expand',
        description:
          'Scale effortlessly with cloud or on-premise infrastructure, built-in Amazon CDN, and multi-device Smart TV and mobile distribution.',
      },
      {
        title: '03. Engage Every Viewer',
        tag: 'Engage',
        description:
          'Boost watch time and retention with captivating UI/UX, Alie AI content recommendations, and flexible SVOD, TVOD, and AVOD models.',
      },
      {
        title: 'Earn 100% of Content Revenue',
        tag: 'Monetize',
        description:
          'Keep every dollar you earn from subscriptions, rentals, pay-per-view events, and ads—nothing except your content revenue.',
      },
    ],
    deepDiveTitle: 'Built to Outperform Legacy Platforms',
    deepDiveSubtitle:
      'From live TV broadcasters to independent creators, OTTFast removes technical bottlenecks and third-party algorithm dependency.',
    deepDiveItems: [
      {
        title: 'PowerStream Live Broadcasting',
        meta: 'Live TV',
        description:
          'Deliver ultra-low-latency live channels and events to millions of concurrent viewers without large production crews or heavy hardware.',
      },
      {
        title: 'Captivate On-Demand Library',
        meta: 'VOD Suite',
        description:
          'Operate live and on-demand catalogs simultaneously with custom lineups, smart playlists, and instant global search.',
      },
      {
        title: 'Studio-Grade DRM & Compliance',
        meta: 'Protection',
        description:
          'Protect premium catalogs against piracy with built-in Multi-DRM, dynamic watermarking, and strict geo-access controls.',
      },
    ],
  },
  {
    slug: 'blog',
    title: 'Blog',
    tagline: 'OTTFast EDITORIAL & INSIGHTS',
    shortDescription:
      'Actionable guides on OTT strategy, Smart TV native app development, monetization playbooks, and streaming infrastructure.',
    heroHeadline: 'OTT Strategy, Streaming Tech & Industry Insights',
    heroSummary:
      'Explore practical articles from the OTTFast team on building profitable streaming businesses, scaling VOD & live delivery, and maximizing viewer retention.',
    accentHex: '#2DD4BF',
    glowRgba: 'rgba(45, 212, 191, 0.38)',
    ctaLabel: 'Explore OTT Solutions',
    ctaHref: '/#solutions',
    metrics: [
      { label: 'Topics', value: 'OTT, TV Apps, VOD' },
      { label: 'Focus', value: 'Growth & Architecture' },
      { label: 'Audience', value: 'Broadcasters & Creators' },
      { label: 'Updates', value: 'Weekly Insights' },
    ],
    highlightsTitle: 'Featured Articles',
    highlights: [
      {
        title: '6 Steps to Transform Your OTT Strategy',
        tag: 'Strategy',
        meta: 'April 17, 2025 • 6 min read',
        description:
          'In today’s competitive digital landscape, having a robust OTT strategy is essential—from audience ownership and multi-screen reach to hybrid SVOD/AVOD monetization.',
      },
      {
        title: '5 Creative Strategies for OTT Content Success',
        tag: 'Growth',
        meta: 'April 15, 2025 • 5 min read',
        description:
          'OTT content is revolutionizing entertainment, education, and enterprise communication. Learn how top channels package episodic series and live events.',
      },
      {
        title: '10 Fresh Ideas to Revolutionize OTT Experiences',
        tag: 'UX & AI',
        meta: 'April 8, 2025 • 7 min read',
        description:
          'Delivering exceptional OTT experiences goes beyond video playback—discover how AI recommendations, interactive overlays, and fast UI elevate retention.',
      },
      {
        title: '9 Must-Know Tips for Modern OTT Solutions',
        tag: 'Platform',
        meta: 'April 4, 2025 • 6 min read',
        description:
          'Businesses and hospitality providers are rapidly adopting modern OTT & IPTV stacks. Here is what to prioritize for reliability, DRM, and scale.',
      },
      {
        title: 'Why TV App Developers Should Use Native Android APKs Over WebView',
        tag: 'Engineering',
        meta: 'Technical Deep Dive • 5 min read',
        description:
          'Compare hardware-accelerated native Android TV playback, D-pad navigation, and memory efficiency against WebView wrappers on living-room screens.',
      },
      {
        title: 'Driving Change in TV: Top 4 Challenges in Streaming Services',
        tag: 'Broadcast',
        meta: 'Industry Report • 6 min read',
        description:
          'From bitrate adaptation and CDN peering to ad-blocker resilience with SSAI, learn how modern broadcasters solve the hardest streaming bottlenecks.',
      },
    ],
    deepDiveTitle: 'Why Own Your Streaming Channel?',
    deepDiveSubtitle:
      'Key takeaways from our most-read broadcast, hospitality, and creator economy playbooks.',
    deepDiveItems: [
      {
        title: 'Goodbye Cable, Hello Branded Bundles',
        meta: 'Market Shift',
        description:
          'Viewers increasingly prefer direct-to-consumer niche streaming apps over bloated cable packages.',
      },
      {
        title: 'Hybrid Monetization Wins',
        meta: 'Revenue',
        description:
          'Combining ad-supported free tiers with premium SVOD passes and TVOD premieres maximizes lifetime subscriber value.',
      },
      {
        title: 'Living-Room Presence Matters',
        meta: 'Distribution',
        description:
          'Launching native apps on Samsung Tizen, LG webOS, Roku, Fire TV, and Apple TV drives 3x longer watch sessions.',
      },
    ],
  },
  {
    slug: 'learn',
    title: 'Learn',
    tagline: 'OTTFast STREAMING ACADEMY',
    shortDescription:
      'Master the fundamentals of OTT architecture, adaptive bitrate transcoding, Multi-DRM security, and subscriber monetization.',
    heroHeadline: 'Learn Modern OTT Streaming & Monetization',
    heroSummary:
      'Build deep expertise in end-to-end video delivery—covering cloud transcoding, HLS/DASH packaging, server-side ad insertion, and multi-screen app publishing.',
    accentHex: '#FBBF24',
    glowRgba: 'rgba(251, 191, 36, 0.36)',
    ctaLabel: 'Explore Platform Stack',
    ctaHref: '/products',
    metrics: [
      { label: 'Curriculum', value: 'End-to-End OTT' },
      { label: 'Protocols', value: 'HLS, DASH, RTMP, SRT' },
      { label: 'Monetization', value: 'SVOD, TVOD, AVOD' },
      { label: 'Level', value: 'Beginner to Architect' },
    ],
    highlightsTitle: 'Core Learning Tracks',
    highlights: [
      {
        title: 'Track 1: OTT vs. IPTV vs. Traditional Broadcast',
        tag: 'Fundamentals',
        description:
          'Understand how over-the-top internet delivery differs from managed-network IPTV and hybrid HbbTV broadcast workflows.',
      },
      {
        title: 'Track 2: Adaptive Bitrate (ABR) Transcoding',
        tag: 'Video Tech',
        description:
          'Learn how multi-resolution encoding ladders (360p to 4K) eliminate buffering across mobile, desktop, and 4K Smart TVs.',
      },
      {
        title: 'Track 3: Content Protection & Multi-DRM',
        tag: 'Security',
        description:
          'Explore Widevine, FairPlay, PlayReady, AES-128 encryption, signed URLs, and dynamic watermarking to stop stream piracy.',
      },
      {
        title: 'Track 4: Monetization & SSAI Ad Insertion',
        tag: 'Revenue',
        description:
          'Design sustainable revenue models using recurring subscriptions, transactional rentals, pay-per-view, and server-side ads.',
      },
    ],
    deepDiveTitle: 'Architecture Concepts Explained',
    deepDiveSubtitle:
      'Practical knowledge designed for media founders, product managers, and broadcast engineers.',
    deepDiveItems: [
      {
        title: 'CDN Edge Caching & Global Latency',
        meta: 'Delivery',
        description:
          'How distributed edge nodes cache video segments close to viewers for instant startup and minimal rebuffering.',
      },
      {
        title: 'AI Recommendation Engines',
        meta: 'Engagement',
        description:
          'How watch-history embeddings and metadata tags surface relevant titles to increase average session duration.',
      },
      {
        title: 'White-Label App Ecosystems',
        meta: 'Distribution',
        description:
          'What it takes to ship and maintain synchronized apps across iOS, Android, Web, Roku, Fire TV, Apple TV, and Tizen.',
      },
    ],
  },
  {
    slug: 'tutorials',
    title: 'Tutorials',
    tagline: 'HANDS-ON WALKTHROUGHS',
    shortDescription:
      'Practical step-by-step tutorials to launch your OTT platform, configure live streams, and publish mobile & TV apps.',
    heroHeadline: 'Step-by-Step OTTFast Video & Setup Tutorials',
    heroSummary:
      'Follow clear, hands-on walkthroughs to go from raw video files to a fully branded, monetized streaming service across web, mobile, and Smart TV.',
    accentHex: '#F97316',
    glowRgba: 'rgba(249, 115, 22, 0.38)',
    ctaLabel: 'Start With Standard Plan',
    ctaHref: '/pricing',
    metrics: [
      { label: 'Time to Launch', value: 'Minutes, Not Months' },
      { label: 'Coding Required', value: 'Zero Code' },
      { label: 'App Targets', value: 'Web, Mobile & TV' },
      { label: 'Guidance', value: 'Step-by-Step' },
    ],
    highlightsTitle: 'Popular Walkthroughs',
    highlights: [
      {
        title: 'Tutorial 1: Launch Your White-Label OTT Site',
        tag: '10 min',
        description:
          'Connect your custom domain, upload your logo, pick your color theme in the Visual Designer, and publish your storefront.',
      },
      {
        title: 'Tutorial 2: Ingest Videos & Build Series',
        tag: '8 min',
        description:
          'Batch upload source videos, trigger automatic ABR transcoding, add multi-language subtitles, and organize episodes into seasons.',
      },
      {
        title: 'Tutorial 3: Go Live With PowerStream',
        tag: '12 min',
        description:
          'Configure OBS or hardware encoders using RTMP/SRT ingest keys, preview your live feed, and enable automatic VOD recording.',
      },
      {
        title: 'Tutorial 4: Enable SVOD, TVOD & Promo Codes',
        tag: '9 min',
        description:
          'Connect Stripe or regional payment gateways, create monthly/annual tiers, and configure pay-per-view access rules.',
      },
    ],
    deepDiveTitle: 'Advanced Deployment Checklists',
    deepDiveSubtitle:
      'Everything you need before submitting your apps or migrating existing subscriber catalogs.',
    deepDiveItems: [
      {
        title: 'Smart TV Store Submission Checklist',
        meta: 'TV Apps',
        description:
          'Prepare splash screens, 16:9 hero assets, remote-control focus states, and privacy policies for Roku, Apple TV, and Samsung Tizen.',
      },
      {
        title: 'Configuring Geo-Blocking & Concurrent Limits',
        meta: 'Access',
        description:
          'Lock licensed titles to specific countries and cap simultaneous streams per subscriber plan in three clicks.',
      },
      {
        title: 'Testing Playback QoE & Analytics',
        meta: 'Telemetry',
        description:
          'Verify startup latency, adaptive bitrate switching, and real-time viewer telemetry before your public premiere.',
      },
    ],
  },
  {
    slug: 'case-studies',
    title: 'Case Studies',
    tagline: 'PROVEN CUSTOMER OUTCOMES',
    shortDescription:
      'See how broadcasters, educators, filmmakers, sports leagues, and enterprises scale with OTTFast.',
    heroHeadline: 'Real-World OTT Launches & Growth Stories',
    heroSummary:
      'Discover how media brands and organizations across 8+ industries launch independent streaming platforms, eliminate revenue splits, and scale to tens of thousands of concurrent viewers.',
    accentHex: '#4ADE80',
    glowRgba: 'rgba(74, 222, 128, 0.36)',
    ctaLabel: 'Explore Industries',
    ctaHref: '/industries',
    metrics: [
      { label: 'Revenue Retained', value: '100% (0% Cut)' },
      { label: 'Scale Proven', value: '50,000+ Concurrent' },
      { label: 'Sectors Served', value: '8+ Industries' },
      { label: 'Uptime SLA', value: '99.99% Enterprise' },
    ],
    highlightsTitle: 'Featured Deployments',
    highlights: [
      {
        title: 'Regional Broadcast Network → 24/7 Live + VOD',
        tag: 'Broadcast & Media',
        meta: '+340% Watch Time • 6 TV Platforms',
        description:
          'Migrated legacy cable programming to PowerStream Live and Captivate VOD across Web, iOS, Android, Roku, Fire TV, and Samsung Tizen with SSAI ad monetization.',
      },
      {
        title: 'Global EduTech Academy → 100% Independent',
        tag: 'Education',
        meta: 'Zero Platform Cut • 45K+ Students',
        description:
          'Replaced third-party course marketplaces with a branded web and mobile learning portal featuring DRM-protected lectures and live cohort classrooms.',
      },
      {
        title: 'Independent Film Studio → Direct TVOD & PPV',
        tag: 'Filmmakers',
        meta: '5x Revenue Per Release • Studio DRM',
        description:
          'Launched red-carpet digital premieres and 48-hour movie rentals worldwide with dynamic watermarking and zero aggregator revenue sharing.',
      },
      {
        title: 'Fitness & Creator Collective → Recurring Passes',
        tag: 'Fitness & Creators',
        meta: '0% Commission • Instant Launch',
        description:
          'Moved away from ad-dependent social feeds to a dedicated subscription app offering structured workout programs and exclusive fan memberships.',
      },
    ],
    deepDiveTitle: 'Measurable Business Impact',
    deepDiveSubtitle:
      'Consistent outcomes reported by teams switching from fragmented tools to OTTFast.',
    deepDiveItems: [
      {
        title: 'Faster Time-to-Market',
        meta: 'Launch Speed',
        description:
          'Go live with branded web, mobile, and Smart TV apps in a fraction of the cost and timeline of custom agency builds.',
      },
      {
        title: 'Predictable Infrastructure Scaling',
        meta: 'Reliability',
        description:
          'Auto-scaling servers and built-in Amazon CDN handle sudden live premiere traffic spikes without buffering.',
      },
      {
        title: 'Full Audience & Data Ownership',
        meta: 'Analytics',
        description:
          'Own every subscriber email, payment relationship, and engagement heatmap without third-party gatekeepers.',
      },
    ],
  },
]

export function getResourceBySlug(slug?: string): ResourcePageData | undefined {
  if (!slug) return undefined
  return RESOURCES_DATA.find((item) => item.slug === slug)
}
