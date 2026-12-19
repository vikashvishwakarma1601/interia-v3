import {
  Briefcase,
  House,
  Package,
  ShieldCheck,
  Sparkle,
} from "@/icons/phosphor";

import type { AccordionItem } from "@/components/shared/accordion/accordion";

export const HOW_IT_WORKS_AUDIENCE_OPTIONS = [
  { id: "homeowners", label: "For Homeowners", icon: House },
  { id: "professionals", label: "For Professionals", icon: Briefcase },
] as const;

export const JOURNEY_IMAGES = {
  discover:
    "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=80",
  match:
    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200&q=80",
  execute:
    "https://images.unsplash.com/photo-1615874959474-d60996a1e769?w=1200&q=80",
} as const;

export const HERO_WORKSPACE_IMAGE =
  "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80";

export const homeownerHero = {
  badge: "Designed around you",
  titleLines: ["Transform your home", "with confidence"],
  description:
    "Discover vetted designers, align on vision, and bring your space to life—with clarity at every step.",
  primaryCta: { label: "Explore designers", href: "/designer" },
  secondaryCta: {
    label: "Start with discovery",
    href: "#journey-step-discover",
  },
  overlayLine1: "Trusted by homeowners",
  overlayLine2: "across every style",
};

export const professionalHero = {
  badge: "Professional network",
  titleLines: ["Partner with Interia", "to elevate your", "design career"],
  description:
    "Join an elite community of vetted interior designers. We handle the heavy lifting—lead generation, vetting, and secure payments—so you can focus on creating stunning spaces.",
  primaryCta: { label: "Apply to join", href: "/designer/onboarding" },
  secondaryCta: { label: "View case studies", href: "/services" },
  overlayLine1: "Join 1,200+ top-rated designers",
  overlayLine2: "globally",
};

export const journeySteps = [
  {
    id: "journey-step-discover",
    stepLabel: "01",
    phase: "Discover",
    title: "Find Your Aesthetic Soul",
    body: "Every home tells a story. We start by helping you find yours. Use our AI-powered visual discovery tool to curate elements that speak to your heart—colors that soothe, textures that invite, and layouts that flow.",
    imageSrc: JOURNEY_IMAGES.discover,
    imageAlt: "Warm living room interior with curated furniture",
    imageSide: "left" as const,
    callout: {
      icon: Sparkle,
      text: 'Take the 2-minute "Vibe Quiz" to narrow down your personal design language.',
    },
  },
  {
    id: "journey-step-match",
    stepLabel: "02",
    phase: "Match",
    title: "Connect with a Visionary",
    body: "We don't just find you a designer; we find you a partner. Based on your style, budget, and location, we match you with top-tier professionals who specialize in bringing visions like yours to life.",
    imageSrc: JOURNEY_IMAGES.match,
    imageAlt: "Designer reviewing materials with a client",
    imageSide: "right" as const,
    bullets: [
      "Vetted portfolio access",
      "Direct messaging interface",
      "Transparent pricing & timelines",
    ],
  },
  {
    id: "journey-step-execute",
    stepLabel: "03",
    phase: "Execute",
    title: "Seamless Realization",
    body: "Watch the transformation unfold. Interia manages the logistics, from sourcing the custom armchair to scheduling the final reveal. You focus on the excitement; we focus on the execution.",
    imageSrc: JOURNEY_IMAGES.execute,
    imageAlt: "Finished interior reveal with layered lighting",
    imageSide: "left" as const,
    featureCards: [
      {
        icon: Package,
        title: "Sourcing",
        description: "Exclusive trade discounts.",
      },
      {
        icon: ShieldCheck,
        title: "Quality",
        description: "Hand-picked white-glove service.",
      },
    ] as const,
  },
];

export const onboardingProSteps = [
  {
    n: 1,
    title: "Account Setup",
    body: "Create your professional profile and define your design style and expertise.",
  },
  {
    n: 2,
    title: "Portfolio Review",
    body: "Our design board reviews your past work to ensure it meets Interia’s aesthetic standards.",
  },
  {
    n: 3,
    title: "Identity Verification",
    body: "Secure KYC process to verify your credentials and business registration for trust.",
  },
  {
    n: 4,
    title: "Launch",
    body: "Start receiving matched leads and pitch for exclusive high-budget projects.",
  },
];

export const onboardingHomeSteps = [
  {
    n: 1,
    title: "Share your vision",
    body: "Tell us about your space, lifestyle, and budget in a short guided brief.",
  },
  {
    n: 2,
    title: "Meet your matches",
    body: "Review curated designer profiles aligned to your style and project scope.",
  },
  {
    n: 3,
    title: "Begin your project",
    body: "Collaborate in one place with milestones, approvals, and secure payments.",
  },
];

export const faqHomeowner: AccordionItem[] = [
  {
    id: "faq-timeline",
    title: "What is the average timeline for a project?",
    content:
      "Timelines vary by scope, but most full-room projects move from discovery to install in 8–16 weeks. Your designer will outline milestones after the first consultation.",
  },
  {
    id: "faq-vetting",
    title: "How are the designers vetted?",
    content:
      "Every professional completes portfolio review, reference checks, and verification of credentials. We only showcase designers who meet Interia’s quality bar.",
  },
  {
    id: "faq-furniture",
    title: "Do I have to purchase furniture through Interia?",
    content:
      "No. You can source independently, use trade discounts through your designer, or mix both—we keep procurement flexible while protecting your budget.",
  },
];

export const faqProfessional: AccordionItem[] = [
  {
    id: "faq-cost",
    title: "How much does it cost to join?",
    content:
      "Joining the Interia Pro network is free. We only charge a small platform commission on successful projects, ensuring we only make money when you do.",
  },
  {
    id: "faq-commission",
    title: "What is the platform commission?",
    content:
      "We take a flat 10% commission on project milestones. This covers lead generation, escrow services, legal support, and project management tools.",
  },
  {
    id: "faq-leads",
    title: "How are leads matched to my profile?",
    content:
      "Our matching engine looks at your portfolio style, budget history, and location to present your profile to clients who are a fit for your aesthetic.",
  },
  {
    id: "faq-docs",
    title: "What documents are required for verification?",
    content:
      "We require a valid business license (if applicable), proof of identity, and a minimum of three high-resolution case studies of completed projects.",
  },
];

export const ctaHomeowner = {
  titleLines: ["Ready to design", "the home you deserve?"],
  description:
    "Browse vetted talent, compare portfolios, and book a consultation in minutes.",
  button: { label: "Find your designer", href: "/designer" },
};

export const ctaProfessional = {
  titleLines: ["Ready to focus on design", "again?"],
  description:
    "Join the waiting list today and be part of the next wave of top-tier designers on Interia.",
  button: { label: "Grow with Interia", href: "/designer/onboarding" },
};

export const comparisonRows: {
  feature: string;
  interia: string;
  traditional: string;
}[] = [
  {
    feature: "Lead quality",
    interia: "Pre-vetted high-budget clients",
    traditional: "Unpredictable, often low budget",
  },
  {
    feature: "Payment security",
    interia: "Escrow protected milestones",
    traditional: "Chasing invoices, high risk",
  },
  {
    feature: "Admin & contracts",
    interia: "Automated legal & billing",
    traditional: "Manual drafting, legal overhead",
  },
  {
    feature: "Visibility",
    interia: "Targeted global exposure",
    traditional: "Limited to personal network",
  },
];
