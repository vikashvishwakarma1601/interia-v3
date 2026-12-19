import type { AccordionItem } from "@/components/shared/accordion/accordion";

export const HOMEPAGE_BEFORE_AFTER = {
  beforeImage:
    "https://plus.unsplash.com/premium_photo-1723901831135-782c98d8d8e0?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  afterImage:
    "https://plus.unsplash.com/premium_photo-1683140814137-39263758c8a4?q=80&w=2747&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  beforeImageAlt: "Before image",
  afterImageAlt: "After image",
} as const;

export const HOMEPAGE_SECTION_IDS = {
  hero: "homepage-hero",
  services: "homepage-services",
  journey: "homepage-journey",
  professionals: "homepage-professionals",
  matcher: "homepage-matcher",
  social: "homepage-social",
  faq: "homepage-faq",
} as const;

export interface HomepageNavItem {
  label: string;
  href: string;
  isActive?: boolean;
}

export const HOMEPAGE_NAV: HomepageNavItem[] = [
  { label: "Services", href: `#${HOMEPAGE_SECTION_IDS.services}` },
  { label: "How it works", href: `/how-it-works` },
  { label: "Services", href: `/services` },
  {
    label: "For professionals",
    href: `#${HOMEPAGE_SECTION_IDS.professionals}`,
  },
  { label: "Pricing", href: `/budget-estimator` },
];

export const HOMEPAGE_HERO = {
  badge: "ESTABLISHED MMXXIV",
  titleLines: ["Every Space", "Begins with", "a Vision."],
  description:
    "Bridging high-end architectural editorial with personalized design services. Your residence is more than a space; it's a curated legacy.",
  collage: {
    mainImage:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=80",
    accentTitle: "Featured Space",
    accentSubtitle: "The Nordic Pavilion",
    accentMatch: "98% Match",
    detailImage:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=85",
  },
} as const;

export const HOMEPAGE_HERO_INQUIRY = {
  lookingFor: {
    label: "What are you looking for",
    placeholder: "Select a service",
    options: [
      { value: "interior-designer", label: "Interior designer" },
      { value: "architect", label: "Architect" },
      { value: "landscape-designer", label: "Landscape designer" },
      { value: "kitchen-specialist", label: "Kitchen specialist" },
      { value: "full-home-studio", label: "Full-home studio" },
    ],
  },
  location: {
    label: "Location",
    placeholder: "City",
  },
  projectType: {
    label: "Project type",
    placeholder: "Select a type",
    options: [
      { value: "new-build", label: "New build" },
      { value: "renovation", label: "Renovation" },
      { value: "single-room", label: "Single room" },
      { value: "full-residence", label: "Full residence" },
      { value: "commercial", label: "Commercial" },
    ],
  },
  budget: {
    label: "Budget",
    placeholder: "Select a range",
    options: [
      { value: "under-5-lakh", label: "Under ₹5 lakh" },
      { value: "5-15-lakh", label: "₹5 – 15 lakh" },
      { value: "15-40-lakh", label: "₹15 – 40 lakh" },
      { value: "40-lakh-1-crore", label: "₹40 lakh – 1 crore" },
      { value: "above-1-crore", label: "Above ₹1 crore" },
    ],
  },
  cta: "Explore Professionals",
  lead: {
    title: "Where should we reach you?",
    description:
      "Leave your name and mobile number. We'll introduce professionals matched to this brief.",
    nameLabel: "Name",
    namePlaceholder: "Your full name",
    mobileLabel: "Mobile number",
    mobilePlaceholder: "10-digit mobile number",
    submit: "Request a match",
    successTitle: "Request received",
    successBody:
      "A specialist will call you shortly with professionals matched to your project.",
  },
} as const;

export const HOMEPAGE_TRUST_STRIP = [
  { value: "4.9/5", label: "AVG. RATING" },
  { value: "Verified", label: "PROFESSIONALS" },
  { value: "10k+", label: "PROJECTS COMPLETED" },
] as const;

export const HOMEPAGE_SERVICES = {
  eyebrow: "THE CURATED COLLECTION",
  title: "Specialized Expertise",
  description:
    "Access a diverse ecosystem of design professionals vetted for quality and innovation across all home domains. Our curated network ensures your vision is matched with technical mastery.",
  cta: { label: "View all services", href: `/services` },
  tiles: [
    {
      id: "interior",
      variant: "tall" as const,
      title: "Interior Design",
      badge: "VERIFIED EXPERT",
      description:
        "Functional, aesthetically driven spaces curated for your unique lifestyle and aesthetic.",
      image:
        "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900&q=85",
    },
    {
      id: "architecture",
      variant: "wide" as const,
      title: "Architecture",
      badge: "VERIFIED EXPERT",
      description:
        "Structural innovation and blueprinting for new builds or high-end residential renovations.",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=85",
    },
    {
      id: "landscaping",
      variant: "square" as const,
      title: "Landscaping",
      badge: "VERIFIED",
      description: "",
      image:
        "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=800&q=85",
    },
    {
      id: "kitchen",
      variant: "square" as const,
      title: "Modular Kitchen",
      badge: "VERIFIED",
      description: "",
      image:
        "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&q=85",
    },
  ],
} as const;

export const HOMEPAGE_JOURNEY = {
  title: "The Journey to Your New Home",
  subtitle:
    "A seamless four-step process designed to remove the friction from hiring professional designers.",
  steps: [
    {
      id: "1",
      title: "Tell us your needs",
      body: "Share your style, budget, and project dimensions with our easy brief tool.",
    },
    {
      id: "2",
      title: "Receive proposals",
      body: "Get custom project estimates from verified designers within 48 hours.",
    },
    {
      id: "3",
      title: "Compare & chat",
      body: "Review portfolios, check client feedback, and interview your favorites.",
    },
    {
      id: "4",
      title: "Hire with confidence",
      body: "Secure payments and project protection for peace of mind through completion.",
    },
  ],
} as const;

export const HOMEPAGE_PROFESSIONALS = {
  eyebrow: "PROFESSIONAL PARTNERS",
  title: ["Grow Your Design", "Business with", "Premium Clients"],
  bullets: [
    {
      title: "Quality leads",
      body: "Access homeowners already looking for your specific design aesthetic and budget.",
    },
    {
      title: "Portfolio visibility",
      body: "A high-conversion digital gallery to showcase your firm’s best work to a targeted audience.",
    },
    {
      title: "Business tools",
      body: "Contract management, invoicing, and messaging built specifically for design workflows.",
    },
  ],
  cta: { label: "Join as a professional", href: "/designer/onboarding" },
  quote: {
    text: "The Atelier transformed our client pipeline. We've closed three major residential projects in just four months.",
    firm: "Studio Noir Designs",
    meta: "Member since 2023",
    avatar:
      "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=120&q=80",
  },
  image:
    "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200&q=85",
} as const;

export const HOMEPAGE_MATCHER = {
  eyebrow: "CONCIERGE MATCHING",
  titleLead: "Let's define your ",
  titleAccent: "ideal",
  titleEnd: " space.",
  location: {
    step: "01",
    label: "Where is your project?",
    placeholder: "e.g. Austin, Texas or 78701",
  },
  aesthetic: {
    step: "02",
    label: "What is your aesthetic?",
    options: [
      {
        id: "minimalist",
        label: "Minimalist",
        hint: "Clean lines, airy spaces",
      },
      { id: "modern", label: "Modern", hint: "Bold structures, contemporary" },
      {
        id: "traditional",
        label: "Traditional",
        hint: "Classic, heritage-rich",
      },
      {
        id: "industrial",
        label: "Industrial",
        hint: "Raw materials, loft vibes",
      },
      {
        id: "midcentury",
        label: "Mid-Century",
        hint: "Iconic 50s & 60s forms",
      },
    ],
  },
  budget: {
    step: "03",
    label: "What is your investment range?",
    options: ["Under $50k", "$50k — $150k", "$150k — $500k", "$500k+"],
  },
  submit: "Unlock My Recommendations",
  footnote: "Average matching time: 12 minutes",
} as const;

export const HOMEPAGE_SOCIAL_STATS = [
  { value: "12k+", label: "GLOBAL PROJECTS" },
  { value: "3.4k", label: "ACTIVE FIRMS" },
  { value: "98%", label: "CLIENT SATISFACTION" },
  { value: "$2B+", label: "PROJECT VALUE" },
] as const;

export const HOMEPAGE_TESTIMONIALS = {
  homeowner: {
    quote:
      "I was overwhelmed by the thought of renovating our 1920s colonial. The Atelier matched us with an architect who preserved the history while bringing modern comfort. The vetting process saved us so much time.",
    name: "Sarah Jenkins",
    role: "Homeowner, Westchester",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=160&q=80",
  },
  professional: {
    badge: "TOP PROFESSIONAL 2024",
    quote:
      "The Atelier isn't just a lead generator; it's a partnership. The project briefs we receive are detailed and serious, allowing our design team to focus on creativity rather than administrative vetting.",
    name: "Julian Vane",
    role: "Principal at Vane Architectura",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=160&q=80",
  },
} as const;

export const HOMEPAGE_FAQ_ITEMS: AccordionItem[] = [
  {
    id: "pricing",
    title: "How does the pricing work?",
    content:
      "Professionals provide proposals based on your brief. You compare scope and fees before committing; platform fees are transparent at checkout.",
  },
  {
    id: "vetting",
    title: "How are designers vetted?",
    content:
      "We verify licenses, portfolios, and client references. Only practitioners who meet our quality bar receive verified badges.",
  },
  {
    id: "matched",
    title: "How long does it take to get matched?",
    content:
      "Most homeowners receive qualified proposals within 48 hours. Complex projects may take slightly longer depending on scope.",
  },
  {
    id: "unhappy",
    title: "What if I'm not happy with a match?",
    content:
      "You can request additional introductions and work with support to refine your brief before hiring.",
  },
  {
    id: "payment",
    title: "Is my payment secure?",
    content:
      "Payments are processed through secure providers with milestone-based releases where applicable.",
  },
];
