import type { LeadRecord } from '../types/stepstone.ts';
import { formatNigerianWhatsAppDigits } from './whatsapp.ts';

export type PromptMotionLevel = 'subtle' | 'moderate' | 'cinematic';
export type PromptMotionTierSetting = 'auto' | PromptMotionLevel;

export interface DesignDirectionSpec {
  id: string;
  label: string;
  mood: string;
  palette: {
    primary: string;
    secondary: string;
    accent: string;
    neutrals: string;
    swatches: Array<{ role: string; hex: string }>;
  };
  typography: {
    heading: string;
    body: string;
  };
  layoutPersonality: string;
  referenceFeel: string;
  avoidExtra: string;
  defaultMotionPersonality: string;
}

export const DESIGN_DIRECTIONS: DesignDirectionSpec[] = [
  {
    id: 'd1',
    label: 'Abuja Limestone & Deep Canopy',
    mood: 'executive, calm, assured',
    palette: {
      primary: '#12372A (Deep Canopy Green)',
      secondary: '#F5F2EB (Warm Limestone)',
      accent: '#B68D40 (Muted Brass)',
      neutrals: '#18181B (Charcoal Ink) / #57534E (Stone Gray) / #FFFFFF',
      swatches: [
        { role: 'Primary', hex: '#12372A' },
        { role: 'Secondary', hex: '#F5F2EB' },
        { role: 'Accent', hex: '#B68D40' },
        { role: 'Ink', hex: '#18181B' },
      ],
    },
    typography: {
      heading: 'Cormorant Garamond',
      body: 'Plus Jakarta Sans',
    },
    layoutPersonality: 'editorial asymmetric split with generous negative space and numbered section markers',
    referenceFeel: 'bespoke architectural residential studio + private wealth advisory',
    avoidExtra: 'boxy 4-column feature grids, glossy dark overlays that muddle property photography',
    defaultMotionPersonality: 'slow and elegant',
  },
  {
    id: 'd2',
    label: 'Obsidian Ink & Burnished Gold',
    mood: 'authoritative, sharp, prestigious',
    palette: {
      primary: '#0B1320 (Obsidian Navy)',
      secondary: '#FAF8F5 (Gallery Ivory)',
      accent: '#C28A2B (Burnished Gold)',
      neutrals: '#1E293B (Slate Text) / #64748B (Muted Slate) / #E2E8F0 (Hairline)',
      swatches: [
        { role: 'Primary', hex: '#0B1320' },
        { role: 'Secondary', hex: '#FAF8F5' },
        { role: 'Accent', hex: '#C28A2B' },
        { role: 'Ink', hex: '#1E293B' },
      ],
    },
    typography: {
      heading: 'Playfair Display',
      body: 'Source Sans 3',
    },
    layoutPersonality: 'full-width architectural showcase alternating between dark contrast bands and airy property spreads',
    referenceFeel: 'Sotheby’s-caliber estate brokerage + modern architectural digest',
    avoidExtra: 'neon badges, crowded card borders, bouncy SaaS hover scales',
    defaultMotionPersonality: 'slow and refined',
  },
  {
    id: 'd3',
    label: 'Raw Terracotta & Sunlit Plaster',
    mood: 'tactile, grounded, hospitable',
    palette: {
      primary: '#7C2D12 (Baked Terracotta)',
      secondary: '#FBF7F2 (Sunlit Plaster)',
      accent: '#273B2C (Olive Canopy)',
      neutrals: '#1C1917 (Espresso Ink) / #78716C (Clay Gray) / #E7E5E4 (Stone Border)',
      swatches: [
        { role: 'Primary', hex: '#7C2D12' },
        { role: 'Secondary', hex: '#FBF7F2' },
        { role: 'Accent', hex: '#273B2C' },
        { role: 'Ink', hex: '#1C1917' },
      ],
    },
    typography: {
      heading: 'Instrument Serif',
      body: 'DM Sans',
    },
    layoutPersonality: 'warm magazine-style layout with offset imagery and clean specification tables',
    referenceFeel: 'contemporary Mediterranean/West African courtyard residences',
    avoidExtra: 'sterile corporate blue headers, identical 3-card icon rows, flat grey backgrounds',
    defaultMotionPersonality: 'warm and deliberate',
  },
  {
    id: 'd4',
    label: 'Blueprint Cobalt & Crisp Plaster',
    mood: 'crisp, technical, reliable',
    palette: {
      primary: '#1E3A8A (Architectural Cobalt)',
      secondary: '#F8FAFC (Drafting White)',
      accent: '#0F766E (Structural Teal)',
      neutrals: '#0F172A (Deep Ink) / #475569 (Graphite) / #CBD5E1 (Grid Line)',
      swatches: [
        { role: 'Primary', hex: '#1E3A8A' },
        { role: 'Secondary', hex: '#F8FAFC' },
        { role: 'Accent', hex: '#0F766E' },
        { role: 'Ink', hex: '#0F172A' },
      ],
    },
    typography: {
      heading: 'Space Grotesk',
      body: 'Nunito Sans',
    },
    layoutPersonality: 'structured modular grid with clean technical property specs and scannable status tags',
    referenceFeel: 'modern urban housing portal + transparent engineering consultancy',
    avoidExtra: 'heavy decorative serif flourishes, cliché key-handover stock photos, cluttered sidebars',
    defaultMotionPersonality: 'snappy and confident',
  },
  {
    id: 'd5',
    label: 'Charcoal Concrete & Copper',
    mood: 'bold, urban, decisive',
    palette: {
      primary: '#18181B (Architectural Charcoal)',
      secondary: '#F4F4F5 (Raw Concrete)',
      accent: '#B45309 (Warm Copper)',
      neutrals: '#09090B (Carbon) / #52525B (Steel Gray) / #FFFFFF',
      swatches: [
        { role: 'Primary', hex: '#18181B' },
        { role: 'Secondary', hex: '#F4F4F5' },
        { role: 'Accent', hex: '#B45309' },
        { role: 'Ink', hex: '#09090B' },
      ],
    },
    typography: {
      heading: 'Bricolage Grotesque',
      body: 'Work Sans',
    },
    layoutPersonality: 'strong Swiss-style asymmetric blocks with oversized typographic section titles and crisp hairline dividers',
    referenceFeel: 'high-end metropolitan developer + industrial loft showcase',
    avoidExtra: 'rounded bubbly pills, pastel SaaS gradients, symmetrical 3x3 icon grids',
    defaultMotionPersonality: 'snappy and confident',
  },
  {
    id: 'd6',
    label: 'Savannah Olive & Warm Travertine',
    mood: 'calm, residential, enduring',
    palette: {
      primary: '#365314 (Deep Olive)',
      secondary: '#F5F3EE (Travertine Sand)',
      accent: '#9A3412 (Burnt Sienna)',
      neutrals: '#1C1917 (Umber Ink) / #57534E (Warm Taupe) / #E7E2D8',
      swatches: [
        { role: 'Primary', hex: '#365314' },
        { role: 'Secondary', hex: '#F5F3EE' },
        { role: 'Accent', hex: '#9A3412' },
        { role: 'Ink', hex: '#1C1917' },
      ],
    },
    typography: {
      heading: 'Fraunces',
      body: 'Manrope',
    },
    layoutPersonality: 'spacious landscape framing with left-aligned copy and clean property highlight strips',
    referenceFeel: 'master-planned residential estate + boutique hospitality sanctuary',
    avoidExtra: 'cold sterile whites, generic corporate stock portraits, cramped mobile cards',
    defaultMotionPersonality: 'slow and elegant',
  },
  {
    id: 'd7',
    label: 'Deep Petrol & Alabaster',
    mood: 'modern, trustworthy, composed',
    palette: {
      primary: '#0F4C5C (Deep Petrol Teal)',
      secondary: '#FAFAFA (Alabaster)',
      accent: '#D97706 (Amber Ochre)',
      neutrals: '#111827 (Obsidian) / #4B5563 (Cool Slate) / #E5E7EB',
      swatches: [
        { role: 'Primary', hex: '#0F4C5C' },
        { role: 'Secondary', hex: '#FAFAFA' },
        { role: 'Accent', hex: '#D97706' },
        { role: 'Ink', hex: '#111827' },
      ],
    },
    typography: {
      heading: 'Syne',
      body: 'IBM Plex Sans',
    },
    layoutPersonality: 'bold split header with sticky filterable property rail and clear buyer inspection steps',
    referenceFeel: 'progressive commercial real estate platform + boutique investment desk',
    avoidExtra: 'generic checkmark lists inside colored boxes, cliché skyline silhouettes, overly playful bounce curves',
    defaultMotionPersonality: 'crisp and assured',
  },
  {
    id: 'd8',
    label: 'Oxblood Heritage & Parchment',
    mood: 'established, stately, discreet',
    palette: {
      primary: '#5C1A1B (Heritage Oxblood)',
      secondary: '#FAF6F0 (Warm Parchment)',
      accent: '#1F3A3D (Bottle Green)',
      neutrals: '#1E1B18 (Ink Black) / #6B655E (Stone) / #E6DFD3',
      swatches: [
        { role: 'Primary', hex: '#5C1A1B' },
        { role: 'Secondary', hex: '#FAF6F0' },
        { role: 'Accent', hex: '#1F3A3D' },
        { role: 'Ink', hex: '#1E1B18' },
      ],
    },
    typography: {
      heading: 'Libre Baskerville',
      body: 'Karla',
    },
    layoutPersonality: 'classic understated editorial layout with framed photography and crisp tabular estate details',
    referenceFeel: 'long-standing family estate firm + legal/private client property counsel',
    avoidExtra: 'flashy futuristic glow effects, aggressive popups, uppercase all-caps body blocks',
    defaultMotionPersonality: 'slow and refined',
  },
  {
    id: 'd9',
    label: 'Slate Steel & Warm Amber',
    mood: 'pragmatic, clear, dependable',
    palette: {
      primary: '#334155 (Architectural Slate)',
      secondary: '#F8FAFC (Crisp Cloud)',
      accent: '#B45309 (Warm Amber)',
      neutrals: '#0F172A (Midnight) / #64748B (Mid Slate) / #E2E8F0',
      swatches: [
        { role: 'Primary', hex: '#334155' },
        { role: 'Secondary', hex: '#F8FAFC' },
        { role: 'Accent', hex: '#B45309' },
        { role: 'Ink', hex: '#0F172A' },
      ],
    },
    typography: {
      heading: 'Newsreader',
      body: 'Outfit',
    },
    layoutPersonality: 'clean two-column content cadence pairing clear value copy beside real property imagery',
    referenceFeel: 'trusted property management & commercial leasing partner',
    avoidExtra: 'artificial 3D mockup bloat, bloated gradient hero banners, repetitive icon cards',
    defaultMotionPersonality: 'restrained and clear',
  },
  {
    id: 'd10',
    label: 'Midnight Emerald & Soft Clay',
    mood: 'contemporary, serene, high-trust',
    palette: {
      primary: '#064E3B (Midnight Emerald)',
      secondary: '#F7F5F2 (Soft Clay)',
      accent: '#9F580A (RoastedBronze)',
      neutrals: '#171717 (Carbon Ink) / #525252 (Neutral Gray) / #E5E5E5',
      swatches: [
        { role: 'Primary', hex: '#064E3B' },
        { role: 'Secondary', hex: '#F7F5F2' },
        { role: 'Accent', hex: '#9F580A' },
        { role: 'Ink', hex: '#171717' },
      ],
    },
    typography: {
      heading: 'DM Serif Display',
      body: 'Rubik',
    },
    layoutPersonality: 'high-contrast focal hero with alternating image-first and spec-first estate sections',
    referenceFeel: 'modern Ikoyi/Maitama luxury residential collection',
    avoidExtra: 'neon emerald-green buttons everywhere, centered cookie-cutter sections, fake star-rating widgets',
    defaultMotionPersonality: 'calm and deliberate',
  },
];

function hashString(input: string): number {
  let h = 0;
  for (let i = 0; i < input.length; i++) {
    h = (h * 31 + input.charCodeAt(i)) >>> 0;
  }
  return h;
}

export function getDisplayStateName(state: string): string {
  return state === 'FCT (Abuja)' ? 'Abuja' : state.replace(/\s*State$/i, '').trim();
}

export function parseVariantToken(rawVariant?: string | null): {
  designId: string | null;
  motionTier: PromptMotionTierSetting;
} {
  if (!rawVariant) return { designId: null, motionTier: 'auto' };
  const [dPart, mPart] = rawVariant.split(':');
  const validMotion: PromptMotionTierSetting =
    mPart === 'subtle' || mPart === 'moderate' || mPart === 'cinematic' ? mPart : 'auto';
  const matchedDesign = DESIGN_DIRECTIONS.some((d) => d.id === dPart) ? dPart : null;
  return { designId: matchedDesign, motionTier: validMotion };
}

export function recommendMotionLevelForLead(lead: LeadRecord): PromptMotionLevel {
  const cat = lead.business_category.toLowerCase();
  const name = lead.business_name.toLowerCase();
  const isDeveloperOrGroup =
    /developer|development|construction|estates?|group|holdings|homes/i.test(
      `${cat} ${name}`
    );

  if (isDeveloperOrGroup && lead.opportunity_score >= 4) {
    return 'cinematic';
  }
  if (lead.opportunity_score <= 3 && !isDeveloperOrGroup) {
    return 'subtle';
  }
  return 'moderate';
}

export function resolvePromptConfig(
  lead: LeadRecord,
  overrideVariantId?: string | null
): {
  design: DesignDirectionSpec;
  requestedMotionTier: PromptMotionTierSetting;
  resolvedMotionLevel: PromptMotionLevel;
  encodedVariantId: string;
} {
  const { designId, motionTier } = parseVariantToken(
    overrideVariantId !== undefined ? overrideVariantId : lead.mockup_variant_id
  );
  const design =
    DESIGN_DIRECTIONS.find((d) => d.id === designId) ??
    DESIGN_DIRECTIONS[
      hashString(`${lead.id}:${lead.business_name}:${lead.state}`) % DESIGN_DIRECTIONS.length
    ];

  const resolvedMotionLevel: PromptMotionLevel =
    motionTier === 'auto' ? recommendMotionLevelForLead(lead) : motionTier;

  return {
    design,
    requestedMotionTier: motionTier,
    resolvedMotionLevel,
    encodedVariantId: `${design.id}:${motionTier}`,
  };
}

export function getNextDesignVariantId(
  lead: LeadRecord,
  overrideVariantId?: string | null
): string {
  const { design, requestedMotionTier } = resolvePromptConfig(lead, overrideVariantId);
  const idx = DESIGN_DIRECTIONS.findIndex((d) => d.id === design.id);
  const next = DESIGN_DIRECTIONS[(idx + 1) % DESIGN_DIRECTIONS.length];
  return `${next.id}:${requestedMotionTier}`;
}

export function setMotionTierVariantId(
  lead: LeadRecord,
  tier: PromptMotionTierSetting
): string {
  const { design } = resolvePromptConfig(lead);
  return `${design.id}:${tier}`;
}

function getSpecialMomentsForClient(
  lead: LeadRecord,
  motionLevel: PromptMotionLevel
): string[] {
  if (motionLevel === 'subtle') {
    return [];
  }

  const cat = lead.business_category.toLowerCase();
  const isDeveloper = /developer|development|construction|homes|estates?/i.test(cat);
  const isManagement = /management|facility/i.test(cat);

  if (motionLevel === 'moderate') {
    if (isDeveloper) {
      return [
        'Horizontal-scroll or draggable estate portfolio carousel',
        'Testimonial slider with autoplay and pause on hover',
      ];
    }
    if (isManagement) {
      return [
        'Sticky section with changing property-stewardship highlights as you scroll',
        'Testimonial slider with autoplay and pause on hover',
      ];
    }
    return [
      'Horizontal-scroll or draggable featured property carousel',
      'Marquee strip of key covered districts and property services',
    ];
  }

  // Cinematic showpiece: pick 3 distinct special moments
  if (isDeveloper) {
    return [
      'Horizontal-scroll or draggable estate development catalogue carousel',
      'Sticky section with changing project phase / floorplan highlights as you scroll',
      'Magnetic CTA button that follows the cursor on desktop',
    ];
  }
  if (isManagement) {
    return [
      'Sticky section with changing service pillars as you scroll',
      'Image comparison slider / before-after renovation & facility showcase',
      'Testimonial slider with autoplay and pause on hover',
    ];
  }
  return [
    'Horizontal-scroll or draggable featured listings carousel',
    'Marquee strip of covered districts & core property services',
    'Magnetic CTA button that follows the cursor on desktop',
  ];
}

function buildMotionSectionBlock(
  lead: LeadRecord,
  design: DesignDirectionSpec,
  motionLevel: PromptMotionLevel
): string {
  const isSubtle = motionLevel === 'subtle';
  const specialMoments = getSpecialMomentsForClient(lead, motionLevel);
  const personality =
    isSubtle
      ? 'restrained and clear'
      : motionLevel === 'cinematic'
      ? design.defaultMotionPersonality
      : 'snappy and confident';

  const easingCurve = isSubtle
    ? 'cubic-bezier(0.25, 1, 0.5, 1)'
    : 'cubic-bezier(0.22, 1, 0.36, 1)';
  const durations = isSubtle
    ? '180ms micro, 450ms reveals'
    : '200ms micro, 600-900ms reveals';

  const optionalLibraries =
    motionLevel === 'cinematic'
      ? 'GSAP + ScrollTrigger + Lenis smooth scroll'
      : 'none (CSS + IntersectionObserver only)';

  const scrollLines = isSubtle
    ? `- Sections reveal via IntersectionObserver: fade + 16px rise, children staggered by 80ms.
- Cards in grids enter in a gentle cascade, not all at once.
- Sticky nav shrinks cleanly with subtle border/shadow after 80px.`
    : `- Sections reveal via IntersectionObserver: fade + 24px rise, children staggered by 80-120ms.
- Cards in grids enter in a cascade, not all at once.
- Sticky nav shrinks, gains a blur backdrop and shadow after 80px.
- Scroll progress bar at the top (thin, accent color).
- Subtle parallax on one or two large images only.
- Animated number counters for stats, triggered once in view (only on [STAT PLACEHOLDER] metrics).`;

  const specialMomentsSection = isSubtle
    ? `\nSpecial moments (0 — Light & fast small-business mode)\n- None: keep pages fast and distraction-free with Page load, Scroll, and Hover interactions only.\n`
    : `\nSpecial moments (pick ${specialMoments.length})\n${specialMoments.map((m) => `- ${m}`).join('\n')}\n\nForm and feedback\n- Floating labels, animated field focus, inline validation shake.\n- Success state: animated checkmark draw, confetti-free and elegant.\n- WhatsApp button: gentle float plus a soft pulse ring every few seconds.\n`;

  return `─── MOTION & INTERACTION DESIGN ───
Motion level: ${motionLevel}
Motion personality: ${personality}. Use ONE consistent easing curve site-wide (${easingCurve}) and consistent durations (${durations}).

Page load
- Hero headline reveals line by line (masked slide-up or staggered fade) with the subheading and buttons following in sequence.
- Hero image slowly scales (1.08 → 1.0)${isSubtle ? '.' : ' or has gentle parallax.'}
- Navbar fades down; logo and links stagger in.

Scroll
${scrollLines}

Hover and focus
- Cards lift 6px with a deeper shadow and a slight image zoom inside an overflow-hidden frame.
- Buttons: fill-sweep or arrow-slide effect, with a pressed state.
- Links: animated underline growing from the left.
- Custom focus rings that match the brand.
${specialMomentsSection}
Rules
- Animate only transform and opacity (no layout-shifting properties).
- Respect prefers-reduced-motion: disable parallax and big transitions, keep simple fades.
- No animation may delay access to content for more than 1s.
- Disable heavy effects (parallax, magnetic) on touch devices.
- Optional libraries: ${optionalLibraries}.`;
}

function buildIndustryBlocks(lead: LeadRecord): {
  industryLabel: string;
  positioning: string;
  targetVisitors: string;
  primaryGoal: string;
  secondaryGoal: string;
  headline: string;
  subheading: string;
  primaryCta: string;
  secondaryCta: string;
  heroVisual: string;
  aboutBrief: string;
  services: string[];
  catalogueTitle: string;
  catalogueItems: string[];
  whyChooseUs: string[];
  formPurpose: string;
  formFields: string[];
  whatsappPrefill: string;
  toneOfVoice: string;
} {
  const cityOrState = lead.city
    ? `${lead.city}, ${getDisplayStateName(lead.state)}`
    : getDisplayStateName(lead.state);
  const stateDisplay = getDisplayStateName(lead.state);
  const catLower = lead.business_category.toLowerCase();

  if (/developer|development|construction/i.test(catLower)) {
    return {
      industryLabel: 'Real Estate Development & Residential Estates',
      positioning: `Develops and delivers residential estates and investment plots for families and diaspora buyers across ${cityOrState}, backed by transparent documentation and direct inspection access.`,
      targetVisitors: 'Homebuyers, diaspora property investors, corporate housing buyers, and land investors',
      primaryGoal: 'BOOK SITE INSPECTION / WHATSAPP',
      secondaryGoal: 'Showcase active estate developments cleanly and build buyer trust in documentation',
      headline: `Thoughtful Residential Estates Built for ${cityOrState}`,
      subheading: `${lead.business_name} presents active developments, transparent floor plans, and direct site inspection scheduling with our team in ${stateDisplay}.`,
      primaryCta: 'Book Site Inspection',
      secondaryCta: 'Explore Estates',
      heroVisual: `Wide architectural shot of a modern residential duplex development in ${stateDisplay}, warm natural daylight, landscaped compound, no stock-photo people shaking hands`,
      aboutBrief: `2-3 sentences introducing ${lead.business_name} as a property development firm serving ${cityOrState}. Focus on structured estate planning, verifiable documentation processes, and clear communication from inquiry to site inspection without inventing unverified years or awards.`,
      services: [
        `Residential Estate Development: Purpose-built duplexes, terraces, and apartments across ${stateDisplay}`,
        'Serviced Plot Acquisition: Surveyed land parcels with clear boundary layouts and inspection guidance',
        'Architectural & Structural Delivery: End-to-end site execution with practical modern living specifications',
        'Buyer & Diaspora Advisory: Direct virtual/in-person walkthroughs and documentation clarity via WhatsApp',
      ],
      catalogueTitle: 'Estates & Available Units',
      catalogueItems: [
        `[ESTATE / UNIT 1]: 4-Bedroom Detached Duplex in ${cityOrState} — [PLOT / SQM SIZE], [₦ PRICE PLACEHOLDER], "Schedule Viewing" CTA`,
        `[ESTATE / UNIT 2]: 3-Bedroom Terrace Residence in ${stateDisplay} — [SQM / PARKING SPECS], [₦ PRICE PLACEHOLDER], "Schedule Viewing" CTA`,
        `[ESTATE / UNIT 3]: 2-Bedroom Contemporary Apartment — [FLOOR / ESTATE SPECS], [₦ PRICE PLACEHOLDER], "Request Floorplan" CTA`,
        `[ESTATE / UNIT 4]: Serviced Residential Plot — [SIZE IN SQM, TITLE PLACEHOLDER], [₦ PRICE PLACEHOLDER], "Book Site Visit" CTA`,
      ],
      whyChooseUs: [
        'Guided physical or live-video estate inspections before commitment',
        'Clear documentation checkpoints explained upfront in plain language',
        `Direct access to the ${lead.business_name} desk on WhatsApp without middleman friction`,
        `Projects tailored for comfortable family living and long-term value in ${stateDisplay}`,
      ],
      formPurpose: 'Site inspection booking & estate brochure request',
      formFields: ['Full Name', 'WhatsApp / Phone Number', 'Preferred Estate or Unit Type', 'Preferred Inspection Date', 'Notes / Questions'],
      whatsappPrefill: `Good day ${lead.business_name}, I saw your website and would like to book a site inspection / request details for your available properties in ${stateDisplay}.`,
      toneOfVoice: 'confident, grounded, transparent',
    };
  }

  if (/management|facility/i.test(catLower)) {
    return {
      industryLabel: 'Property Management & Real Estate Advisory',
      positioning: `Manages residential and commercial assets, tenant placement, and property advisory across ${cityOrState} with structured maintenance and clear landlord reporting.`,
      targetVisitors: 'Property owners, corporate tenants, families seeking verified rentals, and asset investors',
      primaryGoal: 'WHATSAPP / QUOTE / CONSULTATION',
      secondaryGoal: 'Demonstrate organized asset stewardship and simplify leasing inquiries',
      headline: `Dependable Property Stewardship Across ${cityOrState}`,
      subheading: `${lead.business_name} connects landlords, corporate tenants, and property buyers in ${stateDisplay} through one organized, accountable desk.`,
      primaryCta: 'Request Management Proposal',
      secondaryCta: 'Browse Available Spaces',
      heroVisual: `Clean exterior perspective of a well-maintained apartment residence and commercial frontage in ${stateDisplay}, crisp morning light`,
      aboutBrief: `2-3 sentences highlighting how ${lead.business_name} supports property owners and tenants in ${cityOrState} through verified onboarding, routine facility oversight, and responsive communication.`,
      services: [
        `Residential & Commercial Leasing: Verified tenant screening and structured lease coordination in ${stateDisplay}`,
        'Facility & Asset Maintenance: Scheduled upkeep, vendor supervision, and transparent owner updates',
        'Property Sales & Acquisition: Guided viewings and direct seller-to-buyer transaction support',
        'Landlord Advisory: Practical rent positioning and occupancy planning for local owners',
      ],
      catalogueTitle: 'Managed Spaces & Featured Listings',
      catalogueItems: [
        `[LISTING 1]: Managed 3-Bedroom Apartment in ${cityOrState} — [SPECS PLACEHOLDER], [₦ ANNUAL RENT PLACEHOLDER], "Book Viewing" CTA`,
        `[LISTING 2]: Serviced Commercial Office Suite in ${stateDisplay} — [SQM PLACEHOLDER], [₦ LEASE PLACEHOLDER], "Request Terms" CTA`,
        `[LISTING 3]: 4-Bedroom Semi-Detached Residence — [SPECS PLACEHOLDER], [₦ PRICE / RENT PLACEHOLDER], "Book Viewing" CTA`,
        `[PORTFOLIO 4]: Full-Building Facility Management Retainer — [UNIT COUNT PLACEHOLDER], [CUSTOM QUOTE PLACEHOLDER], "Request Audit" CTA`,
      ],
      whyChooseUs: [
        'Structured tenant vetting and clear documentation handling',
        'Responsive maintenance coordination protecting asset condition',
        `Dedicated local presence across key districts in ${stateDisplay}`,
        'Single direct WhatsApp & phone line for urgent owner or tenant requests',
      ],
      formPurpose: 'Property management quote or viewing booking',
      formFields: ['Full Name', 'Phone / WhatsApp', 'Inquiry Type (Landlord Management / Rent / Buy)', 'Property Location or Preferred Area', 'Message'],
      whatsappPrefill: `Good day ${lead.business_name}, I'm reaching out from your website regarding property management / available spaces in ${stateDisplay}.`,
      toneOfVoice: 'warm, assured, methodical',
    };
  }

  return {
    industryLabel: `${lead.business_category} & Property Brokerage`,
    positioning: `Helps homebuyers, renters, and investors find verified residential and commercial properties across ${cityOrState} with direct WhatsApp viewing coordination.`,
    targetVisitors: 'Homebuyers, renters relocating to the city, commercial space seekers, and diaspora investors',
    primaryGoal: 'BOOK VIEWING / WHATSAPP',
    secondaryGoal: 'Build immediate buyer confidence and turn social/Google traffic into verified viewings',
    headline: `Verified Homes & Commercial Properties in ${cityOrState}`,
    subheading: `Browse curated listings, check clear property specifications, and arrange private inspections directly with ${lead.business_name} in ${stateDisplay}.`,
    primaryCta: 'Book a Viewing',
    secondaryCta: 'Browse Properties',
    heroVisual: `Sunlit modern Nigerian residential home exterior with clean driveway and tropical greenery in ${stateDisplay}`,
    aboutBrief: `2-3 sentences introducing ${lead.business_name} as a responsive real estate firm serving buyers and tenants across ${cityOrState}. Emphasize verified property viewings, honest listing details, and direct guidance.`,
    services: [
      `Residential Sales: Verified detached homes, terraces, and apartments across ${stateDisplay}`,
      `Leasing & Rentals: Screened family apartments and executive residences in ${cityOrState}`,
      'Land & Investment Sourcing: Surveyed plots and commercial assets matched to buyer criteria',
      'Private Inspection Coordination: Same-week physical or live video walkthroughs via WhatsApp',
    ],
    catalogueTitle: 'Featured Properties',
    catalogueItems: [
      `[PROPERTY 1]: 4-Bedroom Modern Duplex in ${cityOrState} — [SPECS PLACEHOLDER], [₦ PRICE PLACEHOLDER], "Book Viewing" CTA`,
      `[PROPERTY 2]: 3-Bedroom Luxury Terrace in ${stateDisplay} — [SPECS PLACEHOLDER], [₦ PRICE PLACEHOLDER], "Book Viewing" CTA`,
      `[PROPERTY 3]: Commercial Plaza / Office Space — [SQM PLACEHOLDER], [₦ PRICE / LEASE PLACEHOLDER], "Request Inspection" CTA`,
      `[PROPERTY 4]: Verified Residential Land Plot — [SIZE PLACEHOLDER], [₦ PRICE PLACEHOLDER], "Inquire on WhatsApp" CTA`,
    ],
    whyChooseUs: [
      `Curated listings across established and fast-growing neighborhoods in ${stateDisplay}`,
      'Straightforward viewing scheduling without endless back-and-forth',
      'Clear property details presented upfront before you travel for inspection',
      `Direct WhatsApp & phone access to ${lead.business_name} advisors`,
    ],
    formPurpose: 'Property viewing / consultation enquiry',
    formFields: ['Full Name', 'WhatsApp / Phone Number', 'Looking to (Buy / Rent / Invest)', 'Preferred Neighborhood & Budget Range', 'Message'],
    whatsappPrefill: `Good day ${lead.business_name}, I saw your website and would like to book a viewing for one of your properties in ${stateDisplay}.`,
    toneOfVoice: 'warm, confident, plain',
  };
}

export interface ClientBrandSheet {
  businessName: string;
  industry: string;
  location: string;
  designLabel: string;
  mood: string;
  swatches: Array<{ role: string; hex: string }>;
  fonts: string;
  layoutPersonality: string;
  motionLevel: PromptMotionLevel;
  motionPersonality: string;
  recommendedMotionTier: PromptMotionLevel;
  encodedVariantId: string;
}

export function buildClientBrandSheet(
  lead: LeadRecord,
  overrideVariantId?: string | null
): ClientBrandSheet {
  const { design, resolvedMotionLevel, encodedVariantId } = resolvePromptConfig(
    lead,
    overrideVariantId
  );
  const block = buildIndustryBlocks(lead);
  const location = lead.city
    ? `${lead.city}, ${getDisplayStateName(lead.state)}, Nigeria`
    : `${getDisplayStateName(lead.state)}, Nigeria`;

  return {
    businessName: lead.business_name,
    industry: block.industryLabel,
    location,
    designLabel: design.label,
    mood: design.mood,
    swatches: design.palette.swatches,
    fonts: `${design.typography.heading} + ${design.typography.body}`,
    layoutPersonality: design.layoutPersonality,
    motionLevel: resolvedMotionLevel,
    motionPersonality:
      resolvedMotionLevel === 'subtle'
        ? 'restrained and clear'
        : resolvedMotionLevel === 'cinematic'
        ? design.defaultMotionPersonality
        : 'snappy and confident',
    recommendedMotionTier: recommendMotionLevelForLead(lead),
    encodedVariantId,
  };
}

export function buildWebsiteBuildPrompt(
  lead: LeadRecord,
  overrideVariantId?: string | null
): string {
  const { design, resolvedMotionLevel } = resolvePromptConfig(lead, overrideVariantId);
  const block = buildIndustryBlocks(lead);
  const stateDisplay = getDisplayStateName(lead.state);
  const location = lead.city
    ? `${lead.city}, ${stateDisplay}, Nigeria`
    : `${stateDisplay}, Nigeria`;

  const waDigits = formatNigerianWhatsAppDigits(lead.phone) || '234XXXXXXXXXX';
  const waHref = `https://wa.me/${waDigits}?text=${encodeURIComponent(block.whatsappPrefill)}`;
  const phoneDisplay = lead.phone?.trim() || '[+234 PHONE NUMBER PLACEHOLDER]';
  const year = new Date().getFullYear();

  const socialLineParts: string[] = [];
  if (lead.instagram_url) socialLineParts.push(`Instagram (${lead.instagram_url})`);
  if (lead.facebook_url) socialLineParts.push(`Facebook (${lead.facebook_url})`);
  const socialDisplay =
    socialLineParts.length > 0
      ? socialLineParts.join(', ')
      : 'WhatsApp + [Instagram/Facebook icon placeholders]';

  const motionBlock = buildMotionSectionBlock(lead, design, resolvedMotionLevel);

  return `ROLE
You are a senior front-end developer and brand designer building a
production-ready website for a real business. Make it look
custom-designed, not templated.

─── 1. BUSINESS ───
Name: ${lead.business_name}
Industry: ${block.industryLabel}
Location: ${location}
One-line positioning: ${block.positioning}
Target visitors: ${block.targetVisitors}
Primary conversion goal: ${block.primaryGoal}
Secondary goal: ${block.secondaryGoal}

─── 2. DESIGN DIRECTION ───
Design preset: ${design.label}
Brand mood (3 words): ${design.mood}
Palette: Primary ${design.palette.primary}; Secondary ${design.palette.secondary}; Accent ${design.palette.accent}; Neutrals ${design.palette.neutrals}
Typography: ${design.typography.heading} (Headings) + ${design.typography.body} (Body) via Google Fonts
Layout personality: ${design.layoutPersonality}
Reference feel: ${design.referenceFeel} (match spirit, not copy)
Avoid: generic icon-grid card rows, default Inter/Poppins, purple
gradients, centered-everything layouts, stock-photo clichés, ${design.avoidExtra}, and any
section that could be swapped into another industry's site unchanged.

─── 3. TECH STACK ───
Vite + React + TypeScript + Tailwind (or clean single-file HTML5 + Tailwind CSS + Vanilla JS if deployed statically)
Single deliverable: Complete multi-section responsive web app (clean project structure or standalone index.html)
Hosting target: Vercel / Netlify / cPanel

─── 4. PAGE STRUCTURE ───
Navigation (sticky): Home, About, Services, Properties, Testimonials, Contact + Primary CTA (${block.primaryCta})

Hero
- Headline: "${block.headline}"
- Subheading: "${block.subheading}"
- Buttons: ${block.primaryCta} / ${block.secondaryCta}
- Visual: ${block.heroVisual}

About: ${block.aboutBrief}

Services (${block.services.length} items):
${block.services.map((s) => `- ${s}`).join('\n')}

Core catalogue (${block.catalogueTitle}):
- Items:
${block.catalogueItems.map((item) => `  • ${item}`).join('\n')}
- Fields per card: Property photo with explicit width/height, neighborhood tag, bedroom/sqm/title spec line, clearly marked [₦ PRICE PLACEHOLDER], and direct CTA button.

Why Choose Us (${block.whyChooseUs.length} items):
${block.whyChooseUs.map((w) => `- ${w}`).join('\n')}

Testimonials: 3 cards.
- Card 1 (Marked Placeholder — replace with real client feedback): "[CLIENT QUOTE PLACEHOLDER — e.g. Smooth inspection process and clear property brief from the ${lead.business_name} team in ${stateDisplay}.]" — [CLIENT NAME PLACEHOLDER, District]
- Card 2 (Placeholder clearly marked for replacement): "[REPLACE WITH VERIFIED BUYER OR TENANT QUOTE]" — [CLIENT NAME PLACEHOLDER]
- Card 3 (Placeholder clearly marked for replacement): "[REPLACE WITH VERIFIED LANDLORD OR INVESTOR QUOTE]" — [CLIENT NAME PLACEHOLDER]

Form section
- Purpose: ${block.formPurpose}
- Fields: ${block.formFields.join(', ')}
- Success state: Polite confirmation acknowledging receipt and inviting immediate follow-up on WhatsApp if urgent.

Contact
- Address: ${lead.city ? `${lead.city}, ${stateDisplay}, Nigeria — [INSERT FULL STREET ADDRESS]` : `[INSERT FULL OFFICE STREET ADDRESS IN ${stateDisplay}, NIGERIA]`}
- Phone: ${phoneDisplay}
- Email: [INSERT OFFICIAL EMAIL OR OMIT BEFORE LAUNCH]
- Hours: [Mon–Fri 8:30am–5:30pm, Sat 10:00am–3:00pm — VERIFY HOURS]
- Map: [INSERT GOOGLE MAPS EMBED URL FOR ${cityLocationSafe(lead)}]

Footer: Quick Links, Services, Contact, Social links (${socialDisplay}),
"© ${year} ${lead.business_name}. All Rights Reserved."

${motionBlock}

─── 5. WHATSAPP FLOATING BUTTON (all pages) ───
Fixed bottom-right, official WhatsApp green (#25D366), gentle float
animation, opens: ${waHref}
Message: "${block.whatsappPrefill}"
Include aria-label="Chat with ${lead.business_name} on WhatsApp", safe-area padding on mobile, and ensure it never
covers form buttons or footer links.

─── 6. CONTENT RULES ───
- Write real, specific copy for ${block.industryLabel} in ${stateDisplay}. No lorem ipsum.
- Do not invent prices, stats, awards, years in business, or client
  names. Use clearly marked placeholders like [₦ PRICE PLACEHOLDER] instead.
- Imagery: Use Unsplash real-estate architecture URLs with descriptive alt text (prepared cleanly for replacement with the client's real estate photos) + aspect-ratio placeholders.
- Tone of voice: ${block.toneOfVoice}.

─── 7. TECHNICAL REQUIREMENTS ───
- Mobile-first, fully responsive (test 360px, 768px, 1280px)
- Semantic HTML5, one H1, logical heading order
- WCAG AA contrast, visible focus states, keyboard navigable,
  prefers-reduced-motion respected
- SEO: title, meta description, Open Graph tags, canonical,
  RealEstateAgent / LocalBusiness JSON-LD schema with the real
  address and phone
- Performance: lazy-load below-the-fold images, width/height set to
  prevent layout shift, preload hero font/image, minimal JS,
  target Lighthouse 90+
- Sticky nav with mobile menu, smooth scrolling, scroll-reveal
  animations (IntersectionObserver), subtle hover states
- Form: client-side validation, accessible error messages, animated
  success state, no backend yet (ready for Formspree / custom FORM_ENDPOINT + optional WhatsApp handoff)
- Clean, commented code with sections labelled

─── 8. DEFINITION OF DONE ───
Before replying, check: every nav link scrolls to a real section;
form validates and shows success; WhatsApp link works with the
encoded message; no horizontal scroll on mobile; all images have alt
text; no placeholder text left unmarked.

OUTPUT
Return the complete code, then a short list of what I must replace
(images, prices, street address, map embed, testimonials${lead.phone ? '' : ', phone number'}).`;
}

function cityLocationSafe(lead: LeadRecord): string {
  const stateDisplay = getDisplayStateName(lead.state);
  return lead.city ? `${lead.city}, ${stateDisplay}` : stateDisplay;
}
