export const HOMEOWNER_OVERVIEW_USER = {
  firstName: "Elena",
} as const;

export const HOMEOWNER_ACTIVE_PROJECT = {
  eyebrow: "Ongoing Narrative",
  title: "Modern Minimalist Villa",
  statusLabel: "65% Complete",
  heroImage:
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&h=640&fit=crop&q=80",
  phaseLabel: "Next Milestone",
  phaseName: "Kitchen Cabinetry Installation",
  timelineCtaLabel: "Project Timeline",
  stats: [
    { label: "Time Elapsed", value: "4.5 Months" },
    { label: "Total Orders", value: "12 Items" },
    { label: "Collaborators", value: "4 Experts" },
  ],
} as const;

export const HOMEOWNER_UPCOMING_CONSULTATIONS = [
  {
    id: "1",
    day: "24",
    month: "Oct",
    title: "Video call with Sarah Jenkins",
    timeLabel: "14:30 – Design Review",
  },
  {
    id: "2",
    day: "27",
    month: "Oct",
    title: "On-site Lighting Audit",
    timeLabel: "10:00 – Site Visit",
    dimmed: true,
  },
] as const;

export const HOMEOWNER_BUDGET_SUMMARY = {
  title: "Total Project Estimate",
  amountMain: "$342,000",
  amountCurrency: "USD",
  ctaLabel: "Detailed Breakdown",
  ctaHref: "/budget-estimator",
  rows: [
    { label: "Materials & Sourcing", value: "42%", progress: 42 },
    { label: "Professional Fees", value: "28%", progress: 28 },
  ],
} as const;

export const HOMEOWNER_RECENT_MESSAGES = [
  {
    id: "m1",
    name: "Sarah Jenkins",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=96&h=96&fit=crop&q=80",
    preview: "I’ve attached the revised 3D renders for the living…",
    time: "12m ago",
  },
  {
    id: "m2",
    name: "Marcus Thorne",
    avatar:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=96&h=96&fit=crop&q=80",
    preview: "Did you see my note about the marble threshold?",
    time: "2h ago",
  },
] as const;

export const HOMEOWNER_UNREAD_MESSAGE_COUNT = 3;

export const HOMEOWNER_SUGGESTED_DESIGNERS = {
  title: "Smart Match",
  body: "Based on your Minimalist Villa aesthetic, we found two new designers you’ll love.",
  avatars: [
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=96&h=96&fit=crop&q=80",
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=96&h=96&fit=crop&q=80",
  ],
} as const;

export const HOMEOWNER_OVERVIEW_INSPIRATIONS = [
  {
    id: "i1",
    src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&h=500&fit=crop&q=80",
    alt: "Living room",
  },
  {
    id: "i2",
    src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=400&h=500&fit=crop&q=80",
    alt: "Kitchen",
  },
  {
    id: "i3",
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=500&fit=crop&q=80",
    alt: "Bedroom",
  },
] as const;

export const HOMEOWNER_SAVED_DESIGNERS_PREVIEW = [
  {
    id: "d1",
    name: "Julian Voigt",
    style: "Minimalist & Brutalist",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&q=80",
  },
  {
    id: "d2",
    name: "Clara Amelie",
    style: "Luxe Contemporary",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&q=80",
  },
] as const;
