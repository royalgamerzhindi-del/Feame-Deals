export type AudienceMode = 'creators' | 'brands';

export type ServiceCategory = 'all' | 'production' | 'growth' | 'deals';

export type PricingModel = 'monthly' | 'campaign' | 'onetime' | 'commission';

export type ServiceIconKey =
  | 'image'
  | 'scissors'
  | 'mail'
  | 'megaphone'
  | 'lightbulb'
  | 'sparkles';

export interface ServiceItem {
  id: string;
  name: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  slaLabel: string;
  accent: 'primary' | 'secondary';
  icon: ServiceIconKey;
  tagline: string;
  description: string;
  priceLabel: string;
  pricingModel: PricingModel;
  priceValue: number;
  deliverables: string[];
  turnaroundNote: string;
  idealFor: string;
  typicalOutcome: string;
}

export interface BridgeStep {
  number: string;
  kicker: string;
  title: string;
  description: string;
  accent: 'primary' | 'secondary';
  outputLabel: string;
}

export interface CaseStudyMetric {
  value: string;
  label: string;
}

export interface CaseStudy {
  id: string;
  kicker: string;
  accent: 'primary' | 'secondary';
  title: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  clientProfile: string;
  timeframe: string;
  challenge: string;
  approach: string[];
  metrics: CaseStudyMetric[];
  quote: {
    text: string;
    author: string;
    role: string;
  };
}

export interface HeroMetric {
  value: string;
  label: string;
}

export interface SubmittedBrief {
  id: string;
  name: string;
  email: string;
  track: 'creator' | 'brand';
  selectedServices: string[];
  notes: string;
  submittedAt: string;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/studio_hero_desk_1798430984066.jpg',
  alt: 'Frame & Deal creator production desk with cinema camera, editing monitors, and storyboard proofs',
};

export const HERO_METRICS: HeroMetric[] = [
  {
    value: '48h',
    label: 'Average thumbnail & packaging turnaround',
  },
  {
    value: '120+',
    label: 'Active brand sponsors in our deal desk',
  },
  {
    value: '18.4M',
    label: 'Monthly organic reach across represented channels',
  },
];

export const AUDIENCE_CONTENT: Record<
  AudienceMode,
  {
    kicker: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
    accent: 'primary' | 'secondary';
  }
> = {
  creators: {
    kicker: 'Creator production & management',
    description:
      'Offload thumbnails, retention editing, email handling, weekly video ideas, and custom AI prompts—plus inbound sponsor deals negotiated for you.',
    ctaLabel: 'Explore services',
    ctaHref: '#services',
    accent: 'primary',
  },
  brands: {
    kicker: 'Brand sponsorship pipeline',
    description:
      'Sponsor vetted YouTube and newsletter creators with studio-grade creative integrations, guaranteed delivery windows, and clear conversion tracking.',
    ctaLabel: 'Submit campaign brief',
    ctaHref: '#book-call',
    accent: 'secondary',
  },
};

export const SERVICE_FILTERS: Array<{ id: ServiceCategory; label: string }> = [
  { id: 'all', label: 'All services' },
  { id: 'production', label: 'Production' },
  { id: 'growth', label: 'Growth & AI' },
  { id: 'deals', label: 'Brand deals' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'thumbnail-design',
    name: 'Thumbnail Design',
    category: 'production',
    categoryLabel: 'Production',
    slaLabel: '48h SLA',
    accent: 'primary',
    icon: 'image',
    tagline: 'A/B tested packaging · +3.2% avg CTR',
    description:
      'Three click-tested thumbnail concepts and title pairings per video, built for mobile feed contrast and curiosity gaps.',
    priceLabel: 'From $650/mo',
    pricingModel: 'monthly',
    priceValue: 650,
    deliverables: [
      '3 distinct thumbnail concepts per upload ready for YouTube Test & Compare',
      'Matched mobile-truncated title options (under 55 characters)',
      'First-24-hour CTR review with one rapid visual revision included',
      'Layered Figma/PSD archive maintained in your channel brand system',
    ],
    turnaroundNote: 'First concepts delivered within 48 business hours of raw brief.',
    idealFor: 'Weekly YouTube channels aiming to lift browse and suggested click-through rates.',
    typicalOutcome: '+2.4% to +4.1% median CTR improvement within 6 uploads.',
  },
  {
    id: 'video-editing',
    name: 'Video Editing',
    category: 'production',
    categoryLabel: 'Production',
    slaLabel: '72h cut',
    accent: 'primary',
    icon: 'scissors',
    tagline: 'Long-form + Shorts repurposing',
    description:
      'Retention-paced long-form edits, motion graphics, sound design, and vertical cutdowns ready for Shorts and Reels.',
    priceLabel: 'From $1,800/mo',
    pricingModel: 'monthly',
    priceValue: 1800,
    deliverables: [
      'Up to 4 long-form edits per month (8–18 minutes final runtime)',
      'Custom motion callouts, lower thirds, and licensed sound design',
      '2 vertical cutdowns per long-form video formatted for Shorts and Reels',
      'Two timestamped Frame.io review rounds per video with color balance',
    ],
    turnaroundNote: 'Assembly cut in 72 hours; final export within 24 hours of notes.',
    idealFor: 'Creators and founder channels stepping out of the timeline to protect publish cadence.',
    typicalOutcome: '+9–14% average view duration in the first 30 seconds.',
  },
  {
    id: 'email-sponsor-handling',
    name: 'Email & Sponsor Handling',
    category: 'deals',
    categoryLabel: 'Brand deals',
    slaLabel: 'Deal desk',
    accent: 'secondary',
    icon: 'mail',
    tagline: 'Inbox triage · Rate negotiation',
    description:
      'We filter spam, pitch your media kit to warm brands, redline usage rights, and chase net-30 invoices on your behalf.',
    priceLabel: '15% deal fee',
    pricingModel: 'commission',
    priceValue: 0,
    deliverables: [
      'Dedicated sponsor alias monitoring with same-business-day inbound triage',
      'Quarterly rate card calibration and live media kit updates',
      'Contract redlining for exclusivity, whitelisting, and usage windows',
      'Outbound pitching to vetted sponsors plus invoice follow-up through payout',
    ],
    turnaroundNote: 'No monthly retainer—15% commission only on closed, paid brand deals.',
    idealFor: 'Channels receiving inbound interest without structured rate negotiation or outbound reach.',
    typicalOutcome: '1.8x–2.3x higher effective CPM on repeat quarterly packages.',
  },
  {
    id: 'promotion-distribution',
    name: 'Promotion & Distribution',
    category: 'deals',
    categoryLabel: 'Brand deals',
    slaLabel: 'Launch push',
    accent: 'secondary',
    icon: 'megaphone',
    tagline: 'Cross-channel · Brand seeding',
    description:
      'Coordinated launch promos across YouTube, X, newsletters, and paid creator whitelisting to hit sponsor view guarantees.',
    priceLabel: 'From $950/campaign',
    pricingModel: 'campaign',
    priceValue: 950,
    deliverables: [
      'Cross-platform launch thread, newsletter blurb, and pinned community copy',
      'Creator-to-brand UTM tracking links and promo code verification',
      'Mid-campaign pacing checks to ensure sponsor view thresholds are cleared',
      'Post-campaign PDF wrap report with reach, clicks, and retention timestamps',
    ],
    turnaroundNote: 'Campaign rollout plan locked 5 business days before publish date.',
    idealFor: 'Brands launching new products or creators running flagship sponsored series.',
    typicalOutcome: '98% on-time delivery against contracted sponsor view targets.',
  },
  {
    id: 'video-ideas-packaging',
    name: 'Video Ideas & Packaging',
    category: 'growth',
    categoryLabel: 'Growth & AI',
    slaLabel: 'Weekly slate',
    accent: 'primary',
    icon: 'lightbulb',
    tagline: 'Outlier research · Hook scripts',
    description:
      'Eight data-backed video concepts every Monday with validated titles, 30-second intro hooks, and sponsor tie-in angles.',
    priceLabel: 'From $500/mo',
    pricingModel: 'monthly',
    priceValue: 500,
    deliverables: [
      '8 researched outlier concepts delivered every Monday morning',
      'Drafted 30-second spoken hook aligned to thumbnail payoff',
      'Competitor packaging tear-downs and search-vs-browse demand split',
      'Natural sponsor integration angles mapped to each upcoming video',
    ],
    turnaroundNote: 'Delivered weekly on Monday before 9:00 AM ET.',
    idealFor: 'Growing channels ready to replace guesswork topics with repeatable demand.',
    typicalOutcome: '2x faster greenlight cycle with higher baseline browse velocity.',
  },
  {
    id: 'custom-ai-prompts',
    name: 'Custom AI Prompts & Systems',
    category: 'growth',
    categoryLabel: 'Growth & AI',
    slaLabel: 'Prompt kit',
    accent: 'primary',
    icon: 'sparkles',
    tagline: 'Voice-trained workflows',
    description:
      'Bespoke prompt libraries tuned to your channel voice for research synthesis, script outlines, sponsor reads, and email replies.',
    priceLabel: '$750 one-time',
    pricingModel: 'onetime',
    priceValue: 750,
    deliverables: [
      'Channel-voice style guide distilled from your top 10 transcripts',
      '14 tested prompts covering research, hooks, B-roll lists, and sponsor reads',
      'Inbox reply templates for rate pushback, revision limits, and renewals',
      '45-minute recorded handover walkthrough with your team or producer',
    ],
    turnaroundNote: 'Completed and handed over inside 7 business days.',
    idealFor: 'Solo creators and lean teams cutting prep time without sounding generic.',
    typicalOutcome: '4–6 hours saved per weekly video production cycle.',
  },
];

export const BRIDGE_STEPS: BridgeStep[] = [
  {
    number: '01',
    kicker: 'Step 1 · Audit & setup',
    title: 'Lock your production cadence',
    description:
      'We audit your channel analytics, packaging CTR, and brand fit, then assign a dedicated editor, thumbnail designer, and deal manager.',
    accent: 'primary',
    outputLabel: 'Deliverable: Channel audit & 90-day publish slate',
  },
  {
    number: '02',
    kicker: 'Step 2 · Creative engine',
    title: 'Ship better videos every week',
    description:
      'Every upload gets researched video ideas, custom AI prompt briefs, retention editing, and A/B-ready thumbnails delivered inside 48–72 hours.',
    accent: 'primary',
    outputLabel: 'Deliverable: Final edit, 3 thumbnails & hook brief',
  },
  {
    number: '03',
    kicker: 'Step 3 · Sponsor pipeline',
    title: 'Close and promote brand deals',
    description:
      'Our inbox team pitches brands, negotiates rates, coordinates integration reads, and runs launch promotion so both creator and sponsor hit target ROI.',
    accent: 'secondary',
    outputLabel: 'Deliverable: Signed brief, tracking & payout wrap',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'tech-channel-turnaround',
    kicker: 'Creator turnaround · Tech channel (340K subs)',
    accent: 'primary',
    title: '+4.1% CTR lift and 2.3x sponsor revenue in 90 days',
    summary:
      'Replaced ad-hoc thumbnails and unmonitored sponsor emails with our 48-hour packaging desk and outbound brand pitching.',
    imageSrc: '/src/assets/images/case_study_thumbnails_1798430985203.jpg',
    imageAlt: 'Printed photography contact sheets, storyboard proofs, and color swatches on a studio desk',
    clientProfile: 'Hardware & workflow YouTube channel · 340K subscribers',
    timeframe: '90-day engagement (Q3–Q4)',
    challenge:
      'Upload quality was high, yet thumbnails were built hours before publishing and 70% of inbound brand inquiries sat unread or closed below market CPM.',
    approach: [
      'Established a 48-hour thumbnail & title testing pipeline shipping three concepts before every edit locked.',
      'Rebuilt the media kit with verified audience demographics and tiered multi-video quarterly sponsor bundles.',
      'Took over sponsor inbox triage, outbound outreach to 35 warm hardware brands, and net-30 billing.',
    ],
    metrics: [
      { value: '+4.1%', label: 'Average CTR lift across 12 uploads' },
      { value: '2.3x', label: 'Quarterly sponsor revenue increase' },
      { value: '38h', label: 'Median concept turnaround time' },
    ],
    quote: {
      text: 'I stopped scrambling for thumbnails at midnight and finally stopped leaving money on the table when brands emailed. Every integration shipped on schedule.',
      author: 'Devon Reyes',
      role: 'Host & Founder, Benchline Tech',
    },
  },
  {
    id: 'devtools-brand-campaign',
    kicker: 'Brand campaign · DevTools & SaaS',
    accent: 'secondary',
    title: '14 creator integrations delivering 1.9M organic views',
    summary:
      'Matched one software launch budget across 14 vetted creators, handling script briefs, custom AI demo prompts, and promo tracking.',
    imageSrc: '/src/assets/images/case_study_brand_deal_1798430985171.jpg',
    imageAlt: 'Two agency strategists reviewing campaign layout sheets and analytics at a sunlit oak table',
    clientProfile: 'Series B developer tools platform · Product launch sprint',
    timeframe: '6-week launch window',
    challenge:
      'Internal marketing wanted authentic developer demos across YouTube and newsletters without spending weeks chasing individual creator revisions and contracts.',
    approach: [
      'Shortlisted 14 engineering and productivity creators from our roster based on real technical audience overlap.',
      'Wrote tailored talking-point briefs and voice-matched AI demo prompts so reads felt native to each channel.',
      'Managed release sequencing, UTM tracking, and mid-campaign promo boosts across X and email digests.',
    ],
    metrics: [
      { value: '1.9M', label: 'Total organic launch views delivered' },
      { value: '14/14', label: 'Integrations shipped inside launch window' },
      { value: '3.8%', label: 'Average tracked link click-through rate' },
    ],
    quote: {
      text: 'One brief covered fourteen creator deals with zero missed publish dates. Every demo read sounded like the creator actually built something with our product.',
      author: 'Nadia Patel',
      role: 'VP of Marketing, Quarry Cloud',
    },
  },
];
