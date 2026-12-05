import type { LeadRecord } from '../types/stepstone.ts';
import { formatNigerianWhatsAppDigits } from './whatsapp.ts';

export type PromptMotionLevel = 'subtle' | 'moderate' | 'cinematic';
export type PromptMotionTierSetting = 'auto' | PromptMotionLevel;

export interface DesignDirectionSpec {
  id: string;
  label: string;
  mood: string;
  surfaceStyle: string;
  navStyle: string;
  heroStyle: string;
  cardStyle: string;
  sectionCadence: string;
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
    surfaceStyle: 'Warm limestone canvas (#F5F2EB) anchored by deep canopy green contrast sections',
    navStyle: 'Split horizontal bar with hairline bottom rule and crisp right-aligned inspection button',
    heroStyle: 'Asymmetric 60/40 split: left editorial display headline over right tall vertical architectural frame',
    cardStyle: 'Sharp 4px-radius framed cards with thin brass top rule and specification line below photo',
    sectionCadence: 'Numbered sections (01, 02, 03) with generous whitespace and calm editorial rhythm',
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
    label: 'Obsidian Night & Burnished Gold',
    mood: 'authoritative, nocturnal, prestigious',
    surfaceStyle: 'Dark architectural obsidian ground (#0B0F17) paired with gallery ivory contrast showcase band',
    navStyle: 'Transparent overlay header fading to frosted charcoal on scroll with subtle gold underline links',
    heroStyle: 'Full-bleed dark architectural hero with bottom-left headline lockup and subtle edge vignette',
    cardStyle: 'Elevated obsidian slate cards (#131A26) with hairline gold border hover and clean price line',
    sectionCadence: 'Alternating nocturnal obsidian showcase bands and crisp ivory specification spreads',
    palette: {
      primary: '#0B0F17 (Obsidian Night)',
      secondary: '#131A26 (Midnight Slate)',
      accent: '#D4A351 (Burnished Gold)',
      neutrals: '#F8F6F1 (Gallery Ivory) / #94A3B8 (Mist Slate) / #1E293B (Hairline)',
      swatches: [
        { role: 'Primary', hex: '#0B0F17' },
        { role: 'Surface', hex: '#131A26' },
        { role: 'Accent', hex: '#D4A351' },
        { role: 'Ivory', hex: '#F8F6F1' },
      ],
    },
    typography: {
      heading: 'Playfair Display',
      body: 'Source Sans 3',
    },
    layoutPersonality: 'nocturnal full-width architectural showcase alternating dark contrast bands with gallery spreads',
    referenceFeel: 'Sotheby’s-caliber estate brokerage + private twilight residence collection',
    avoidExtra: 'neon badges, washed-out grey boxes, bouncy SaaS hover scales',
    defaultMotionPersonality: 'slow and refined',
  },
  {
    id: 'd3',
    label: 'Baked Terracotta & Sunlit Plaster',
    mood: 'tactile, grounded, hospitable',
    surfaceStyle: 'Sun-warmed plaster surface (#FBF7F2) with earthy terracotta anchor blocks',
    navStyle: 'Centered brand wordmark with flanking navigation links and clean text CTA',
    heroStyle: 'Framed double-image staggered editorial spread with warm terracotta badge & serif display type',
    cardStyle: 'Softly rounded sunlit-stone cards with overlapping neighborhood tag and warm olive CTA',
    sectionCadence: 'Warm magazine-style rhythm alternating horizontal story spreads with structured spec tables',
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
    referenceFeel: 'contemporary West African courtyard architecture + sunlit residential magazine',
    avoidExtra: 'sterile corporate blue headers, identical 3-card icon rows, flat grey backgrounds',
    defaultMotionPersonality: 'warm and deliberate',
  },
  {
    id: 'd4',
    label: 'Blueprint Cobalt & Drafting White',
    mood: 'crisp, technical, transparent',
    surfaceStyle: 'Crisp studio drafting white (#FFFFFF / #F8FAFC) with sharp architectural cobalt rules',
    navStyle: 'Compact utility-grade top bar with crisp 1px grid border and structured inquiry link',
    heroStyle: 'Structured 2-column technical hero: headline + 3 live spec callout boxes beside wide aerial estate photo',
    cardStyle: 'Zero-radius architectural grid cards with 1px slate rules and monospace unit/sqm metrics',
    sectionCadence: 'Modular grid layout with clear structural dividers and scannable status indicators',
    palette: {
      primary: '#1E3A8A (Architectural Cobalt)',
      secondary: '#FFFFFF (Studio White)',
      accent: '#0F766E (Structural Teal)',
      neutrals: '#0F172A (Deep Ink) / #475569 (Graphite) / #CBD5E1 (Grid Line)',
      swatches: [
        { role: 'Primary', hex: '#1E3A8A' },
        { role: 'White', hex: '#FFFFFF' },
        { role: 'Accent', hex: '#0F766E' },
        { role: 'Ink', hex: '#0F172A' },
      ],
    },
    typography: {
      heading: 'Space Grotesk',
      body: 'Nunito Sans',
    },
    layoutPersonality: 'structured modular grid with clean technical property specs and scannable status tags',
    referenceFeel: 'modern urban housing engineering desk + verified land portal',
    avoidExtra: 'heavy decorative serif flourishes, cliché key-handover stock photos, cluttered sidebars',
    defaultMotionPersonality: 'snappy and confident',
  },
  {
    id: 'd5',
    label: 'Swiss Monochrome & Vermilion',
    mood: 'bold, sharp, decisive',
    surfaceStyle: 'High-contrast pure white (#FFFFFF) and jet black (#111111) with razor-thin vermilion accents',
    navStyle: 'Bold uppercase geometric brand mark left, minimal numbered links center, solid black CTA right',
    heroStyle: 'Oversized bold headline stack above full-width panoramic horizontal architectural strip',
    cardStyle: 'Strict Swiss sharp-corner editorial grid with large photography and ultra-clean 2-line caption footer',
    sectionCadence: 'Asymmetric Swiss grid blocks separated by bold 1.5px black hairline rules',
    palette: {
      primary: '#111111 (Jet Ink)',
      secondary: '#FFFFFF (Pure Gallery White)',
      accent: '#DC2626 (Swiss Vermilion)',
      neutrals: '#F4F4F5 (Zinc Mist) / #52525B (Steel Gray) / #18181B (Charcoal)',
      swatches: [
        { role: 'Primary', hex: '#111111' },
        { role: 'White', hex: '#FFFFFF' },
        { role: 'Accent', hex: '#DC2626' },
        { role: 'Mist', hex: '#F4F4F5' },
      ],
    },
    typography: {
      heading: 'Syne',
      body: 'Work Sans',
    },
    layoutPersonality: 'strong Swiss-style asymmetric blocks with oversized typographic section titles and crisp hairline dividers',
    referenceFeel: 'international architectural gallery + metropolitan flagship brokerage',
    avoidExtra: 'rounded bubbly pills, pastel gradients, timid grey-on-grey contrast',
    defaultMotionPersonality: 'snappy and confident',
  },
  {
    id: 'd6',
    label: 'Savannah Olive & Travertine',
    mood: 'calm, organic, enduring',
    surfaceStyle: 'Natural travertine sand (#F3EFE6) layered with deep savannah olive bands',
    navStyle: 'Airy clean top bar with subtle bottom divider and organic underlined navigation items',
    heroStyle: 'Three-frame staggered architectural bento mosaic on the right paired with calm left-aligned copy',
    cardStyle: 'Alternating large left/right horizontal estate spreads instead of repetitive small grid cards',
    sectionCadence: 'Spacious horizontal storytelling bands with inset quote pulls and quiet earth separators',
    palette: {
      primary: '#3F6212 (Savannah Olive)',
      secondary: '#F3EFE6 (Travertine Sand)',
      accent: '#9A3412 (Burnt Sienna)',
      neutrals: '#1C1917 (Umber Ink) / #57534E (Warm Taupe) / #E2DDD2',
      swatches: [
        { role: 'Primary', hex: '#3F6212' },
        { role: 'Sand', hex: '#F3EFE6' },
        { role: 'Accent', hex: '#9A3412' },
        { role: 'Umber', hex: '#1C1917' },
      ],
    },
    typography: {
      heading: 'Fraunces',
      body: 'Manrope',
    },
    layoutPersonality: 'spacious landscape framing with left-aligned copy and alternating horizontal highlight spreads',
    referenceFeel: 'master-planned garden estate + serene boutique residential sanctuary',
    avoidExtra: 'cold clinical pure-white cards, cramped 4-column rows, generic blue callouts',
    defaultMotionPersonality: 'slow and elegant',
  },
  {
    id: 'd7',
    label: 'Deep Espresso & Champagne Sand',
    mood: 'warm, opulent, private',
    surfaceStyle: 'Rich roasted espresso dark canvas (#1C1411) contrasted with soft champagne sand accents (#E3C08D)',
    navStyle: 'Refined slim header in deep espresso with spaced uppercase links and champagne border button',
    heroStyle: 'Split dark luxury hero with arched or tall vertical residence frame and champagne serif display type',
    cardStyle: 'Dark cocoa surface cards (#281D19) with luminous champagne typography and crisp inspection trigger',
    sectionCadence: 'Intimate high-contrast residential showcase with generous vertical breathing room',
    palette: {
      primary: '#1C1411 (Deep Espresso)',
      secondary: '#281D19 (Roasted Cocoa)',
      accent: '#E3C08D (Champagne Sand)',
      neutrals: '#FAF5EE (Cream Silk) / #A8998D (Warm Pewter) / #3F2E27 (Border)',
      swatches: [
        { role: 'Espresso', hex: '#1C1411' },
        { role: 'Cocoa', hex: '#281D19' },
        { role: 'Champagne', hex: '#E3C08D' },
        { role: 'Silk', hex: '#FAF5EE' },
      ],
    },
    typography: {
      heading: 'Bodoni Moda',
      body: 'DM Sans',
    },
    layoutPersonality: 'intimate warm dark-mode luxury showcase with tall architectural frames and restrained gold-sand accents',
    referenceFeel: 'private members residence club + bespoke Maitama/Ikoyi luxury developer',
    avoidExtra: 'bright white default boxes, neon buttons, generic corporate stock smiling faces',
    defaultMotionPersonality: 'slow and refined',
  },
  {
    id: 'd8',
    label: 'Coastal Lagoon & Sea Mist',
    mood: 'fresh, bright, contemporary',
    surfaceStyle: 'Airy sea-mist background (#F1F6F6) with crisp white surfaces and deep lagoon teal',
    navStyle: 'Floating clean white masthead bar over light canvas with smooth coral-terracotta primary button',
    heroStyle: 'Full-width rounded architectural hero container with side-by-side search/inquiry prompt bar',
    cardStyle: 'Clean crisp-white cards on soft mist canvas with crisp rounded-lg corners and coral highlight CTA',
    sectionCadence: 'Breezy modern grid with sticky left section introductions and clean horizontal carousels',
    palette: {
      primary: '#0F5257 (Lagoon Teal)',
      secondary: '#F1F6F6 (Sea Mist)',
      accent: '#E07A5F (Warm Coral Clay)',
      neutrals: '#102A2E (Deep Marine) / #526D70 (Coastal Slate) / #FFFFFF',
      swatches: [
        { role: 'Teal', hex: '#0F5257' },
        { role: 'Mist', hex: '#F1F6F6' },
        { role: 'Coral', hex: '#E07A5F' },
        { role: 'Marine', hex: '#102A2E' },
      ],
    },
    typography: {
      heading: 'Bricolage Grotesque',
      body: 'IBM Plex Sans',
    },
    layoutPersonality: 'modern coastal-inspired split sections with sticky headings and fluid catalogue rails',
    referenceFeel: 'modern Lekki/Victoria Island waterfront residential brokerage',
    avoidExtra: 'gloomy dark gray boxes, stiff 1990s table layouts, generic purple accents',
    defaultMotionPersonality: 'crisp and assured',
  },
  {
    id: 'd9',
    label: 'Heritage Oxblood & Parchment',
    mood: 'established, stately, discreet',
    surfaceStyle: 'Classic cream parchment (#FAF6F0) paired with deep oxblood heritage ink (#5C1A1B)',
    navStyle: 'Classic understated two-tier or centered editorial bar with traditional hairline rules',
    heroStyle: 'Framed architectural inset on warm parchment with classic serif title and calm courtyard photo',
    cardStyle: 'Framed double-bordered gallery cards with understated bottle-green CTA and structured specs',
    sectionCadence: 'Timeless two-column editorial flow prioritizing credibility, clarity, and private counsel',
    palette: {
      primary: '#5C1A1B (Heritage Oxblood)',
      secondary: '#FAF6F0 (Warm Parchment)',
      accent: '#1F3A3D (Bottle Green)',
      neutrals: '#1E1B18 (Ink Black) / #6B655E (Stone) / #E6DFD3',
      swatches: [
        { role: 'Oxblood', hex: '#5C1A1B' },
        { role: 'Parchment', hex: '#FAF6F0' },
        { role: 'Bottle', hex: '#1F3A3D' },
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
    id: 'd10',
    label: 'Nordic Pine & Alabaster Frost',
    mood: 'clean, architectural, serene',
    surfaceStyle: 'Cool alabaster frost (#F4F7F5) paired with deep pine green (#14532D) and crisp sky-blue accents',
    navStyle: 'Minimalist sticky bar with wide horizontal spacing and crisp sky-slate secondary button',
    heroStyle: 'Clean 50/50 split with subtle diagonal crop or recessed grid frame and uncluttered white backdrop',
    cardStyle: 'Pure white flat cards with 1px frosted sage border and crisp typography hierarchy',
    sectionCadence: 'Scandinavian minimalist cadence with generous 96px section spacing and crisp spec rows',
    palette: {
      primary: '#14532D (Nordic Pine)',
      secondary: '#F4F7F5 (Alabaster Frost)',
      accent: '#0369A1 (Clear Horizon Blue)',
      neutrals: '#0F172A (Deep Slate) / #475569 (Muted Gray) / #FFFFFF',
      swatches: [
        { role: 'Pine', hex: '#14532D' },
        { role: 'Frost', hex: '#F4F7F5' },
        { role: 'Horizon', hex: '#0369A1' },
        { role: 'Slate', hex: '#0F172A' },
      ],
    },
    typography: {
      heading: 'Lora',
      body: 'Plus Jakarta Sans',
    },
    layoutPersonality: 'Scandinavian architectural clarity with wide breathing room and clean asymmetric text-to-image ratios',
    referenceFeel: 'contemporary sustainable residential architecture studio',
    avoidExtra: 'heavy drop shadows, dark cluttered overlays, cheesy exclamation-mark copy',
    defaultMotionPersonality: 'restrained and clear',
  },
  {
    id: 'd11',
    label: 'Graphite Steel & Electric Amber',
    mood: 'industrial, bold, kinetic',
    surfaceStyle: 'Matte dark graphite (#18181B) and raw zinc (#27272A) offset with sharp industrial amber (#F59E0B)',
    navStyle: 'Sharp dark utility masthead with crisp amber action button and compact link spacing',
    heroStyle: 'Bold typographic left column over dark architectural steel-and-glass residence backdrop',
    cardStyle: 'High-contrast dark zinc cards (#27272A) with crisp amber price callouts and sharp geometric frames',
    sectionCadence: 'Strong alternating charcoal and clean zinc bands tailored for commercial & mixed-use portfolios',
    palette: {
      primary: '#18181B (Matte Graphite)',
      secondary: '#27272A (Raw Zinc)',
      accent: '#F59E0B (Industrial Amber)',
      neutrals: '#FAFAFA (Pure Crisp Text) / #A1A1AA (Steel Mute) / #3F3F46',
      swatches: [
        { role: 'Graphite', hex: '#18181B' },
        { role: 'Zinc', hex: '#27272A' },
        { role: 'Amber', hex: '#F59E0B' },
        { role: 'Light', hex: '#FAFAFA' },
      ],
    },
    typography: {
      heading: 'Archivo',
      body: 'Outfit',
    },
    layoutPersonality: 'decisive commercial/industrial layout with dark architectural surfaces and sharp amber signposting',
    referenceFeel: 'high-output commercial developer + metropolitan mixed-use real estate desk',
    avoidExtra: 'soft pastel creams, decorative curly serifs, bubbly rounded buttons',
    defaultMotionPersonality: 'snappy and confident',
  },
  {
    id: 'd12',
    label: 'Indigo Ink & Warm Sandstone',
    mood: 'scholarly, composed, dependable',
    surfaceStyle: 'Crisp warm sandstone (#F9F7F4) paired with deep twilight indigo (#1E1B4B) and burnt orange',
    navStyle: 'Balanced editorial top bar with indigo monogram badge and clean left-to-right text navigation',
    heroStyle: 'Wide architectural image centerpiece with overlapping sandstone headline card anchored bottom-left',
    cardStyle: 'Clean sandstone-tinted cards with burnt-orange category eyebrow and structured inspection button',
    sectionCadence: 'Measured two-column content cadence pairing clear advisory notes beside featured listings',
    palette: {
      primary: '#1E1B4B (Twilight Indigo)',
      secondary: '#F9F7F4 (Warm Sandstone)',
      accent: '#C2410C (Burnt Clay)',
      neutrals: '#18181B (Ink) / #52525B (Muted Ink) / #E5E0D8',
      swatches: [
        { role: 'Indigo', hex: '#1E1B4B' },
        { role: 'Sandstone', hex: '#F9F7F4' },
        { role: 'Clay', hex: '#C2410C' },
        { role: 'Ink', hex: '#18181B' },
      ],
    },
    typography: {
      heading: 'Newsreader',
      body: 'Public Sans',
    },
    layoutPersonality: 'composed editorial balance with anchored card overlaps and authoritative typographic scale',
    referenceFeel: 'institutional real estate advisory + commercial leasing brokerage',
    avoidExtra: 'neon purples or gradients, generic SaaS icon grids, bloated hero overlays',
    defaultMotionPersonality: 'calm and deliberate',
  },
  {
    id: 'd13',
    label: 'Bronze Earth & Linen Chalk',
    mood: 'sculptural, refined, grounded',
    surfaceStyle: 'Unbleached linen chalk (#F8F5F0) paired with deep bronze earth (#451A03) and teal contrast',
    navStyle: 'Minimalist transparent top nav shifting to crisp linen bar on scroll',
    heroStyle: 'Split sculptural hero featuring oversized serif typography and dual asymmetric vertical windows',
    cardStyle: 'Gallery-style cards with zero clutter, subtle zoom frame, and crisp bronze price badge',
    sectionCadence: 'Rhythmic editorial spreads contrasting wide horizontal estate vistas with tight specification lists',
    palette: {
      primary: '#451A03 (Deep Bronze Earth)',
      secondary: '#F8F5F0 (Linen Chalk)',
      accent: '#0D9488 (Patina Teal)',
      neutrals: '#1C1917 (Charcoal) / #78716C (Stone) / #E7E0D5',
      swatches: [
        { role: 'Bronze', hex: '#451A03' },
        { role: 'Linen', hex: '#F8F5F0' },
        { role: 'Teal', hex: '#0D9488' },
        { role: 'Charcoal', hex: '#1C1917' },
      ],
    },
    typography: {
      heading: 'DM Serif Display',
      body: 'Figtree',
    },
    layoutPersonality: 'sculptural serif-led editorial presentation with generous padding and balanced asymmetric photography',
    referenceFeel: 'architectural residential design-build studio',
    avoidExtra: 'generic tech blue accents, repetitive centered icons, heavy black borders',
    defaultMotionPersonality: 'slow and elegant',
  },
  {
    id: 'd14',
    label: 'Slate Harbor & Sage Mist',
    mood: 'pragmatic, clear, approachable',
    surfaceStyle: 'Calm sage mist (#EEF2EF) combined with architectural harbor slate (#1E293B) and warm amber',
    navStyle: 'Crisp single-row sticky navigation on white strip with clear contact number & booking button',
    heroStyle: 'Left-aligned warm value proposition beside a clean framed exterior photo + quick trust spec row',
    cardStyle: 'Crisp pure-white cards floating lightly on sage mist with high-contrast slate typography',
    sectionCadence: 'Clean alternating white and sage-mist sections optimized for fast scanning by busy homebuyers',
    palette: {
      primary: '#1E293B (Harbor Slate)',
      secondary: '#EEF2EF (Sage Mist)',
      accent: '#B45309 (Warm Amber)',
      neutrals: '#0F172A (Deep Ink) / #475569 (Slate Mute) / #FFFFFF',
      swatches: [
        { role: 'Slate', hex: '#1E293B' },
        { role: 'Sage Mist', hex: '#EEF2EF' },
        { role: 'Amber', hex: '#B45309' },
        { role: 'White', hex: '#FFFFFF' },
      ],
    },
    typography: {
      heading: 'Bitter',
      body: 'Rubik',
    },
    layoutPersonality: 'approachable structured layout built around clear property search paths and clean trust sections',
    referenceFeel: 'dependable citywide residential letting & sales agency',
    avoidExtra: 'overly dramatic dark gloom, cryptic jargon, excessive hover gymnastics',
    defaultMotionPersonality: 'restrained and clear',
  },
  {
    id: 'd15',
    label: 'Desert Clay & Midnight Ink',
    mood: 'sunlit, crisp, modern',
    surfaceStyle: 'Crisp warm ivory (#FFFDF9) powered by vivid desert clay (#B45309) and deep midnight ink (#0F172A)',
    navStyle: 'Clean modern masthead with bold geometric title and solid midnight CTA button',
    heroStyle: 'Full-width crisp light hero with oversized left headline, compact right intro, and wide hero strip below',
    cardStyle: 'Asymmetric feature cards with warm clay border accent on hover and clear inquiry footer',
    sectionCadence: 'Dynamic editorial grid blending full-width mid-page banner breaks with compact spec grids',
    palette: {
      primary: '#B45309 (Desert Clay)',
      secondary: '#FFFDF9 (Crisp Ivory)',
      accent: '#0F172A (Midnight Ink)',
      neutrals: '#1E293B (Dark Text) / #64748B (Muted Slate) / #F5EDE2 (Clay Tint)',
      swatches: [
        { role: 'Clay', hex: '#B45309' },
        { role: 'Ivory', hex: '#FFFDF9' },
        { role: 'Midnight', hex: '#0F172A' },
        { role: 'Tint', hex: '#F5EDE2' },
      ],
    },
    typography: {
      heading: 'Sora',
      body: 'Source Sans 3',
    },
    layoutPersonality: 'modern geometric contrast pairing crisp light backdrops with confident desert-clay highlights',
    referenceFeel: 'next-gen urban property developer & smart-estate marketer',
    avoidExtra: 'purple gradients, soft washed-out grays, stock-photo clichés',
    defaultMotionPersonality: 'snappy and confident',
  },
  {
    id: 'd16',
    label: 'Midnight Emerald & Raw Concrete',
    mood: 'contemporary, serene, structured',
    surfaceStyle: 'Architectural concrete gray (#ECECE8) paired with deep midnight emerald (#064E3B) and rust accents',
    navStyle: 'Architectural flat top bar with concrete hairline border and solid emerald booking button',
    heroStyle: 'High-contrast asymmetric hero pairing concrete-framed residence imagery with tall emerald accent block',
    cardStyle: 'Crisp crisp-edged concrete & white alternating cards with direct inspection scheduling CTA',
    sectionCadence: 'Alternating concrete-neutral and deep-emerald editorial bands with clean visual pacing',
    palette: {
      primary: '#064E3B (Midnight Emerald)',
      secondary: '#ECECE8 (Raw Concrete)',
      accent: '#9F580A (Roasted Bronze)',
      neutrals: '#171717 (Carbon Ink) / #525252 (Neutral Gray) / #FFFFFF',
      swatches: [
        { role: 'Emerald', hex: '#064E3B' },
        { role: 'Concrete', hex: '#ECECE8' },
        { role: 'Bronze', hex: '#9F580A' },
        { role: 'Carbon', hex: '#171717' },
      ],
    },
    typography: {
      heading: 'Cormorant',
      body: 'Be Vietnam Pro',
    },
    layoutPersonality: 'high-contrast focal hero with alternating image-first and spec-first concrete estate sections',
    referenceFeel: 'contemporary architectural concrete residence portfolio',
    avoidExtra: 'neon emerald buttons everywhere, centered cookie-cutter sections, fake star-rating widgets',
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

function getEffectiveDesignId(lead: LeadRecord): string {
  const { designId } = parseVariantToken(lead.mockup_variant_id);
  if (designId) return designId;
  return DESIGN_DIRECTIONS[
    hashString(`${lead.id}:${lead.business_name}:${lead.state}`) % DESIGN_DIRECTIONS.length
  ].id;
}

export function assignUniqueVariantForLead(
  lead: LeadRecord,
  existingLeads: LeadRecord[],
  excludeDesignIds: string[] = []
): string {
  const { motionTier } = parseVariantToken(lead.mockup_variant_id);
  const usageCounts = new Map<string, number>();
  for (const d of DESIGN_DIRECTIONS) {
    usageCounts.set(d.id, 0);
  }
  for (const other of existingLeads) {
    if (other.id === lead.id) continue;
    const otherDesign = getEffectiveDesignId(other);
    usageCounts.set(otherDesign, (usageCounts.get(otherDesign) ?? 0) + 1);
  }
  for (const excluded of excludeDesignIds) {
    usageCounts.set(excluded, (usageCounts.get(excluded) ?? 0) + 100);
  }

  let minCount = Infinity;
  for (const count of usageCounts.values()) {
    if (count < minCount) minCount = count;
  }

  const leastUsed = DESIGN_DIRECTIONS.filter((d) => (usageCounts.get(d.id) ?? 0) === minCount);
  const picked =
    leastUsed[
      hashString(`${lead.id}:${lead.business_name}:${lead.state}:${Date.now() % 997}`) %
        leastUsed.length
    ] ?? DESIGN_DIRECTIONS[0];

  return `${picked.id}:${motionTier}`;
}

export function assignUniqueVariantsForBatch(
  newLeads: LeadRecord[],
  existingLeads: LeadRecord[]
): LeadRecord[] {
  const runningPool = [...existingLeads];
  return newLeads.map((lead) => {
    const existingToken = parseVariantToken(lead.mockup_variant_id);
    if (existingToken.designId) {
      runningPool.push(lead);
      return lead;
    }
    const assignedVariant = assignUniqueVariantForLead(lead, runningPool);
    const updated: LeadRecord = { ...lead, mockup_variant_id: assignedVariant };
    runningPool.push(updated);
    return updated;
  });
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
  existingLeads: LeadRecord[] = [],
  overrideVariantId?: string | null
): string {
  const { design, requestedMotionTier } = resolvePromptConfig(lead, overrideVariantId);
  if (existingLeads.length > 1) {
    const nextVariant = assignUniqueVariantForLead(lead, existingLeads, [design.id]);
    const nextDesignId = parseVariantToken(nextVariant).designId ?? design.id;
    return `${nextDesignId}:${requestedMotionTier}`;
  }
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
  design: DesignDirectionSpec,
  motionLevel: PromptMotionLevel
): string[] {
  if (motionLevel === 'subtle') {
    return [];
  }

  const allMoments = [
    'Horizontal-scroll or draggable catalogue carousel',
    'Sticky section with changing content as you scroll',
    'Marquee strip of key covered districts and property services',
    'Testimonial slider with autoplay and pause on hover',
    'Image comparison slider / before-after renovation & property showcase',
    'Magnetic CTA button that follows the cursor on desktop',
  ];

  const count = motionLevel === 'moderate' ? 2 : 3;
  const seed = hashString(`${lead.id}:${design.id}:${lead.business_category}`);
  const picked: string[] = [];
  for (let i = 0; i < allMoments.length && picked.length < count; i++) {
    picked.push(allMoments[(seed + i * 2) % allMoments.length]);
  }
  return picked;
}

function buildMotionSectionBlock(
  lead: LeadRecord,
  design: DesignDirectionSpec,
  motionLevel: PromptMotionLevel
): string {
  const isSubtle = motionLevel === 'subtle';
  const specialMoments = getSpecialMomentsForClient(lead, design, motionLevel);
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
  surfaceStyle: string;
  heroStyle: string;
  cardStyle: string;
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
    surfaceStyle: design.surfaceStyle,
    heroStyle: design.heroStyle,
    cardStyle: design.cardStyle,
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
custom-designed, not templated. IMPORTANT: Build this site with the
exact Surface, Color Palette, Typography, Hero Composition, and Card
Style specified below — do NOT reuse generic cream-and-navy layouts.

─── 1. BUSINESS ───
Name: ${lead.business_name}
Industry: ${block.industryLabel}
Location: ${location}
One-line positioning: ${block.positioning}
Target visitors: ${block.targetVisitors}
Primary conversion goal: ${block.primaryGoal}
Secondary goal: ${block.secondaryGoal}

─── 2. DESIGN DIRECTION ───
Design system: ${design.label}
Brand mood (3 words): ${design.mood}
Surface theme: ${design.surfaceStyle}
Palette: Primary ${design.palette.primary}; Secondary ${design.palette.secondary}; Accent ${design.palette.accent}; Neutrals ${design.palette.neutrals}
Typography: ${design.typography.heading} (Headings) + ${design.typography.body} (Body) via Google Fonts
Layout personality: ${design.layoutPersonality}
Section rhythm: ${design.sectionCadence}
Reference feel: ${design.referenceFeel} (match spirit, not copy)
Avoid: generic icon-grid card rows, default Inter/Poppins, purple
gradients, centered-everything layouts, stock-photo clichés, ${design.avoidExtra}, and any
section that could be swapped into another industry's site unchanged.

─── 3. TECH STACK ───
Vite + React + TypeScript + Tailwind (or clean single-file HTML5 + Tailwind CSS + Vanilla JS if deployed statically)
Single deliverable: Complete multi-section responsive web app (clean project structure or standalone index.html)
Hosting target: Vercel / Netlify / cPanel

─── 4. PAGE STRUCTURE ───
Navigation (sticky):
- Style: ${design.navStyle}
- Links: Home, About, Services, Properties, Testimonials, Contact + Primary CTA (${block.primaryCta})

Hero
- Composition: ${design.heroStyle}
- Headline: "${block.headline}"
- Subheading: "${block.subheading}"
- Buttons: ${block.primaryCta} / ${block.secondaryCta}
- Visual: ${block.heroVisual}

About: ${block.aboutBrief}

Services (${block.services.length} items):
${block.services.map((s) => `- ${s}`).join('\n')}

Core catalogue (${block.catalogueTitle}):
- Presentation style: ${design.cardStyle}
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
