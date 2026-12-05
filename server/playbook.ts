import type {
  AgencyPackagesConfig,
  LeadRecord,
  ModeBOutreachRecord,
  OutreachAngle,
} from '../src/types/stepstone.ts';
import { buildWebsiteBuildPrompt, getDisplayStateName } from '../src/utils/websitePrompt.ts';

function resolveAngle(lead: LeadRecord): OutreachAngle {
  switch (lead.website_status) {
    case 'instagram_only':
      return 'instagram_only';
    case 'social_only':
      return 'social_only';
    case 'broken_website':
      return 'broken_website';
    case 'weak_website':
      return 'weak_website';
    default:
      return 'no_website';
  }
}

function resolveIndustryPlural(category: string): string {
  const lower = category.toLowerCase();
  if (/developer|development|construction/i.test(lower)) return 'property developers';
  if (/management|facility/i.test(lower)) return 'property management firms';
  if (/agent|agency|realtor|broker/i.test(lower)) return 'real estate agencies';
  return 'real estate companies';
}

function resolveFoundSourcePhrase(lead: LeadRecord): string {
  const hasGoogle =
    Boolean(lead.google_business_profile_url) ||
    (lead.source_urls ?? []).some((u) => /google\.com/i.test(u));
  if (hasGoogle) return 'on Google';
  return 'online';
}

export function buildPlaybookOutreachForLead(
  lead: LeadRecord,
  packages: AgencyPackagesConfig
): ModeBOutreachRecord {
  if (lead.skip || lead.opportunity_score <= 2) {
    throw new Error(
      `Outreach is blocked for "${lead.business_name}" because it is marked skip (score ${lead.opportunity_score}/5).`
    );
  }
  if (lead.website_status === 'unknown') {
    throw new Error(
      `Outreach paused for "${lead.business_name}": website status is Unknown/Unverified${lead.website_url ? ` (${lead.website_url})` : ''}. Re-inspect or check in browser before sending a DM.`
    );
  }
  if (
    lead.website_url &&
    (lead.website_status === 'no_website' ||
      lead.website_status === 'instagram_only' ||
      lead.website_status === 'social_only')
  ) {
    throw new Error(
      `Outreach paused for "${lead.business_name}": a website URL (${lead.website_url}) exists, so Re-inspect this lead first before drafting a message.`
    );
  }

  const angle = resolveAngle(lead);
  const stateDisplay = getDisplayStateName(lead.state);
  const industryPlural = resolveIndustryPlural(lead.business_category);
  const foundWhere = resolveFoundSourcePhrase(lead);

  const standardTier =
    packages.tiers.find((t) => t.id === 'standard') ?? packages.tiers[1] ?? packages.tiers[0];
  const completePrice = standardTier
    ? `₦${standardTier.priceNaira.toLocaleString('en-NG')}`
    : '₦100,000';

  let observationSentence = `noticed there's no standard website showcasing your properties and services.`;
  let igObservation = `noticed there's no standard website showcasing your services yet.`;
  let demoAction = `I built a free demo for ${lead.business_name}`;

  if (angle === 'instagram_only') {
    observationSentence = `noticed you're active on Instagram, with no standard website showcasing your properties and services.`;
    igObservation = `love your page here, though there's no standard website showcasing your listings yet.`;
  } else if (angle === 'social_only') {
    observationSentence = `noticed buyers mainly reach your social pages without a standard website showcasing your properties and services.`;
    igObservation = `noticed there's no standalone website showcasing your listings yet.`;
  } else if (angle === 'broken_website') {
    observationSentence = `noticed your listed website${lead.website_url ? ` (${lead.website_url})` : ''} isn't loading properly right now to showcase your services.`;
    igObservation = `noticed your listed website isn't loading properly right now.`;
    demoAction = `I built a fresh working demo for ${lead.business_name}`;
  } else if (angle === 'weak_website') {
    observationSentence = `noticed your current website could be upgraded so mobile buyers can browse listings and message you more easily.`;
    igObservation = `noticed your current website could be upgraded for smoother mobile inquiries.`;
    demoAction = `I built a refreshed demo for ${lead.business_name}`;
  }

  const credibilityBenefit =
    angle === 'broken_website'
      ? `rely on fast, working websites to capture more client inquiries and maintain credibility`
      : `use websites to generate more inquiries and improve credibility`;

  const whatsapp_message =
    `Good day,\n\n` +
    `I came across ${lead.business_name} ${foundWhere} and ${observationSentence} ` +
    `Many established ${industryPlural} in ${stateDisplay} ${credibilityBenefit}.\n\n` +
    `To show you what's possible, ${demoAction}. It only takes about 30 seconds to check out, and if you'd like the complete website, it costs just ${completePrice}.\n\n` +
    `Would you like me to send the link?`;

  const instagram_message =
    `Good day! Came across ${lead.business_name} and ${igObservation} ` +
    `I built a quick 30-second free demo website for you (complete site is ${completePrice}). Would you like me to send the link?`;

  const followup_1 =
    `Good day ${lead.business_name}, just following up on the 30-second free website demo I built for your ${stateDisplay} team. Happy to drop the link whenever you'd like to take a quick look.`;

  const followup_2 =
    `Good day ${lead.business_name}, final check-in regarding the free website demo for ${stateDisplay}. No pressure at all — just let me know anytime if you'd like me to send the link.`;

  const preview_brief = buildWebsiteBuildPrompt(lead);

  return {
    score: lead.opportunity_score,
    reason: lead.qualification_reason,
    skip: false,
    angle,
    whatsapp_message,
    instagram_message,
    followup_1,
    followup_2,
    preview_brief,
  };
}

export function buildPlaybookReply(params: {
  lead: LeadRecord | null;
  prospectMessage: string;
  packages: AgencyPackagesConfig;
}): { reply: string; shouldMarkClosed: boolean } {
  const msg = params.prospectMessage.trim();
  const lower = msg.toLowerCase();
  const companyGreeting = params.lead ? `${params.lead.business_name} team` : 'there';

  const basic = params.packages.tiers.find((t) => t.id === 'basic') ?? params.packages.tiers[0];
  const standard =
    params.packages.tiers.find((t) => t.id === 'standard') ?? params.packages.tiers[1];
  const premium =
    params.packages.tiers.find((t) => t.id === 'premium') ?? params.packages.tiers[2];

  const fmt = (n: number) => `₦${n.toLocaleString('en-NG')}`;

  if (/\b(stop|not interested|no thanks|unsubscribe|don't message|dont message|remove us)\b/i.test(lower)) {
    return {
      reply: `Understood, thank you for letting me know, ${companyGreeting}. I won't send any further follow-ups. Wishing your team continued success!`,
      shouldMarkClosed: true,
    };
  }

  if (/\b(get back|next week|later|busy right now|discuss internally|talk to my partner)\b/i.test(lower)) {
    return {
      reply: `No problem at all, ${companyGreeting}. Take your time reviewing with your team, and feel free to reach out whenever it's convenient if you'd like to review the demo link.`,
      shouldMarkClosed: false,
    };
  }

  if (/\b(expensive|above our budget|too much|can't afford|budget|discount|cheaper|reduce|installment|split)\b/i.test(lower)) {
    if (params.packages.authorizePaymentSplit) {
      return {
        reply:
          `Completely understand budget planning, ${companyGreeting}. Our Basic 1-page package starts at ${fmt(basic.priceNaira)} (delivered in ${params.packages.deliveryTimeline.toLowerCase()}), and if needed we can also arrange a 50/50 payment split — half to begin after you approve the demo and half on completion. Would starting with Basic or a split on Standard (${fmt(standard.priceNaira)}) work better?`,
        shouldMarkClosed: false,
      };
    }
    return {
      reply:
        `I understand completely, ${companyGreeting}. If ${fmt(standard.priceNaira)} is above your current budget, our Basic package is ${fmt(basic.priceNaira)} for a clean, mobile-friendly 1-page site with WhatsApp integration and Google Business Profile setup — and you still get to check the free demo first before deciding. Would you like to see that option?`,
      shouldMarkClosed: false,
    };
  }

  if (/\b(difference|compare|between basic|between standard|between premium)\b/i.test(lower)) {
    return {
      reply:
        `Great question, ${companyGreeting}. Basic (${fmt(basic.priceNaira)}, ${basic.pagesLabel}) gives you a clean mobile-friendly landing page with direct WhatsApp contact. Standard (${fmt(standard.priceNaira)}, ${standard.pagesLabel}) is what we recommend for established real estate firms — it adds separate Home, About, Estates, Listings, and Contact pages, property gallery, inquiry form logged to Google Sheets, and Google Maps. Premium (${fmt(premium.priceNaira)}, ${premium.pagesLabel}) adds property search filters, inspection booking, and 1 month of listing updates. Delivery is ${params.packages.deliveryTimeline.toLowerCase()}. Which fits your current stage best?`,
      shouldMarkClosed: false,
    };
  }

  if (/\b(how much|price|cost|pricing|package|fee|rate|charge)\b/i.test(lower)) {
    return {
      reply:
        `Thanks for asking, ${companyGreeting}. We have three transparent packages delivered in ${params.packages.deliveryTimeline.toLowerCase()}:\n` +
        `• Basic (${fmt(basic.priceNaira)}) — ${basic.pagesLabel}, mobile design, WhatsApp CTA & Google Business setup.\n` +
        `• Standard (${fmt(standard.priceNaira)}) — ${standard.pagesLabel}, property gallery, buyer inquiry form, Google Maps & Sheets logging (recommended for established firms).\n` +
        `• Premium (${fmt(premium.priceNaira)}) — ${premium.pagesLabel}, search filters, inspection booking & 1 month listing updates.\n` +
        `Let me know if you'd like me to send the 30-second demo link first.`,
      shouldMarkClosed: false,
    };
  }

  if (/\b(clients|buyers|sales|instagram|why do we need|already get inquiries|get us|convert)\b/i.test(lower)) {
    return {
      reply:
        `Fair question, ${companyGreeting}. A website doesn't guarantee a fixed number of sales on its own, but it gives serious buyers from Instagram, WhatsApp links, and Google one structured place to verify your company, browse properties clearly without scrolling old posts, and reach you directly via WhatsApp or an inquiry form. It also makes any social ads you run look more credible. Would you like me to send the 30-second demo link so you can judge if it helps your positioning?`,
      shouldMarkClosed: false,
    };
  }

  return {
    reply:
      `Thank you for replying, ${companyGreeting}. Here is the free demo concept tailored for ${params.lead ? params.lead.business_name : 'your real estate firm'} so you can see how your listings and WhatsApp inquiry flow would look online (delivered in ${params.packages.deliveryTimeline.toLowerCase()} if you decide to proceed). Let me know your thoughts once you take a quick look!`,
    shouldMarkClosed: false,
  };
}
