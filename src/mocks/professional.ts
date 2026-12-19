export type ProfessionalDiscipline = "interior" | "architecture" | "both";
export type ProfessionalLeadStatus =
  "new" | "unlocked" | "proposed" | "declined";
export type ProfessionalBriefPipeline =
  "needs-quote" | "awaiting-unlock" | "unlocked";
export type ProfessionalProposalStatus =
  "sent" | "viewed" | "shortlisted" | "won" | "lost";
export type ProfessionalProjectStatus = "active" | "review" | "completed";
export type ProfessionalRequestStatus = "open" | "scheduled" | "done";
export type ProfessionalCommissionPhase = "design" | "unlocked" | "handover";

export interface ProfessionalProfile {
  studioName: string;
  contactName: string;
  firstName: string;
  lastName: string;
  discipline: ProfessionalDiscipline;
  city: string;
  email: string;
  phone: string;
  avatarSrc: string | null;
  rating: number;
  reviewCount: number;
  verified: boolean;
  acceptingBriefs: boolean;
  availabilityLabel: string;
  styleLabel: string;
  publicProfileHref: string;
  specialties: string[];
}

export interface ProfessionalLead {
  id: string;
  title: string;
  client: string;
  city: string;
  discipline: ProfessionalDiscipline;
  budgetLabel: string;
  budgetMax: number;
  timeline: string;
  summary: string;
  tags: string[];
  posted: string;
  status: ProfessionalLeadStatus;
  imageSrc: string;
  briefCode: string;
  areaLabel: string;
  scopeLine: string;
  quoteMeta: string;
  pipeline: ProfessionalBriefPipeline;
  badgeLabel: string;
  badgeClass: string;
}

export interface ProfessionalProposal {
  id: string;
  leadId: string;
  title: string;
  client: string;
  fee: number;
  timeline: string;
  status: ProfessionalProposalStatus;
  updated: string;
  note: string;
}

export interface ProfessionalProject {
  id: string;
  title: string;
  client: string;
  city: string;
  stage: string;
  progress: number;
  value: number;
  status: ProfessionalProjectStatus;
  nextVisit: string;
  imageSrc: string;
}

export interface ProfessionalActivity {
  id: string;
  title: string;
  meta: string;
  amountLabel: string;
  tone: "positive" | "neutral" | "warning";
  imageSrc: string;
}

export interface ProfessionalRequest {
  id: string;
  title: string;
  project: string;
  when: string;
  client: string;
  status: ProfessionalRequestStatus;
}

export interface ProfessionalWeekPoint {
  day: string;
  value: number;
}

export type ProfessionalCaseStudyStatus = "published" | "draft";

export interface ProfessionalCaseStudyPhoto {
  id: string;
  src: string;
  label: string;
}

export interface ProfessionalCaseStudy {
  id: string;
  title: string;
  scopeLabel: string;
  location: string;
  budgetLabel: string;
  budgetValue: number;
  year: string;
  areaSqFt: string;
  areaLabel: string;
  story: string;
  tags: string[];
  photos: ProfessionalCaseStudyPhoto[];
  featured: boolean;
  briefMatches: number;
  status: ProfessionalCaseStudyStatus;
  updatedAt: string;
  imageSrc: string;
}

export interface ProfessionalFeeTier {
  id: string;
  title: string;
  priceLabel: string;
  description: string;
}

export interface ProfessionalClientKpi {
  id: string;
  label: string;
  value: string;
  badge: string;
  badgeClass: string;
}

export interface ProfessionalCommission {
  id: string;
  client: string;
  initials: string;
  avatarClass: string;
  project: string;
  milestone: string;
  nextStep: string;
  feeLabel: string;
  feeValue: string;
  progress: number;
  progressClass: string;
  phase: ProfessionalCommissionPhase;
  statusLabel: string;
  statusClass: string;
}

const IMAGES = {
  loft: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=160&h=160&q=80",
  villa:
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=160&h=160&q=80",
  kitchen:
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=160&h=160&q=80",
  office:
    "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=160&h=160&q=80",
  japandi:
    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=160&h=160&q=80",
  coastal:
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=160&h=160&q=80",
  penthouse:
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&h=560&q=80",
  limestoneKitchen:
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&h=560&q=80",
  oakSuite:
    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&h=560&q=80",
  galleryLoft:
    "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&h=560&q=80",
  courtyard:
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&h=560&q=80",
} as const;

export const PROFESSIONAL_CASE_STUDY_IMAGES = [
  IMAGES.penthouse,
  IMAGES.limestoneKitchen,
  IMAGES.oakSuite,
  IMAGES.galleryLoft,
  IMAGES.courtyard,
] as const;

export const PROFESSIONAL_INITIAL_CREDITS = 4;
export const PROFESSIONAL_CREDITS_EXPIRES_AT = "2027-03-31";

export const PROFESSIONAL_INITIAL_PROFILE: ProfessionalProfile = {
  studioName: "Interia Design Studio",
  contactName: "Interia Studio",
  firstName: "Interia",
  lastName: "Studio",
  discipline: "both",
  city: "Barcelona, Spain",
  email: "studio@interia.design",
  phone: "+34 611 204 880",
  avatarSrc:
    "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=160&h=160&q=80",
  rating: 4.9,
  reviewCount: 38,
  verified: true,
  acceptingBriefs: true,
  availabilityLabel: "Accepting Q1 Briefs",
  styleLabel: "Warm Minimalist & Bespoke Millwork",
  publicProfileHref: "/designer/1",
  specialties: [
    "Warm Minimal",
    "Residential Architecture",
    "Turnkey Interiors",
  ],
};

export const PROFESSIONAL_INITIAL_CASE_STUDIES: ProfessionalCaseStudy[] = [
  {
    id: "case-1",
    title: "Eixample Sunlight Penthouse",
    scopeLabel: "3BHK Homes",
    location: "Eixample, Barcelona",
    budgetLabel: "₹6.2L",
    budgetValue: 620000,
    year: "2026",
    areaSqFt: "1,480",
    areaLabel: "1,480 sq ft",
    story:
      "Full 3BHK renovation with sunlight-led living spaces, oak millwork, and a quiet material palette.",
    tags: ["Warm Minimalist", "Bespoke Millwork"],
    photos: [
      { id: "case-1-cover", src: IMAGES.penthouse, label: "Cover Photo" },
      {
        id: "case-1-kitchen",
        src: IMAGES.limestoneKitchen,
        label: "Kitchen",
      },
      { id: "case-1-suite", src: IMAGES.oakSuite, label: "Suite" },
    ],
    featured: true,
    briefMatches: 142,
    status: "published",
    updatedAt: "2026-12-18",
    imageSrc: IMAGES.penthouse,
  },
  {
    id: "case-2",
    title: "Sarrià Limestone Kitchen",
    scopeLabel: "Kitchens & Millwork",
    location: "Sarrià, Barcelona",
    budgetLabel: "₹3.8L",
    budgetValue: 380000,
    year: "2026",
    areaSqFt: "620",
    areaLabel: "620 sq ft",
    story:
      "Limestone island, pantry millwork, and a compact kitchen planned around daily cooking.",
    tags: ["Bespoke Millwork", "Limestone"],
    photos: [
      {
        id: "case-2-cover",
        src: IMAGES.limestoneKitchen,
        label: "Cover Photo",
      },
    ],
    featured: false,
    briefMatches: 98,
    status: "published",
    updatedAt: "2026-12-12",
    imageSrc: IMAGES.limestoneKitchen,
  },
  {
    id: "case-3",
    title: "Gràcia Oak Primary Suite",
    scopeLabel: "3BHK Homes",
    location: "Gràcia, Barcelona",
    budgetLabel: "₹2.4L",
    budgetValue: 240000,
    year: "2025",
    areaSqFt: "680",
    areaLabel: "680 sq ft",
    story:
      "Primary suite and study with acoustic oak paneling, wardrobe millwork, and a quiet reading corner.",
    tags: ["Warm Minimalist", "Bespoke Millwork"],
    photos: [
      { id: "case-3-cover", src: IMAGES.oakSuite, label: "Cover Photo" },
    ],
    featured: false,
    briefMatches: 76,
    status: "published",
    updatedAt: "2026-11-28",
    imageSrc: IMAGES.oakSuite,
  },
  {
    id: "case-4",
    title: "Poblenou Gallery Loft",
    scopeLabel: "Boutique Hospitality",
    location: "Poblenou, Barcelona",
    budgetLabel: "₹5.5L",
    budgetValue: 550000,
    year: "2025",
    areaSqFt: "1,120",
    areaLabel: "1,120 sq ft",
    story:
      "Hospitality loft with gallery lighting, limewash walls, and flexible display millwork.",
    tags: ["Warm Minimalist", "Indoor-Outdoor"],
    photos: [
      { id: "case-4-cover", src: IMAGES.galleryLoft, label: "Cover Photo" },
    ],
    featured: false,
    briefMatches: 68,
    status: "published",
    updatedAt: "2026-11-14",
    imageSrc: IMAGES.galleryLoft,
  },
  {
    id: "case-5",
    title: "Sitges Coastal Courtyard",
    scopeLabel: "Villas & Courtyards",
    location: "Sitges, Barcelona",
    budgetLabel: "₹8.4L",
    budgetValue: 840000,
    year: "2026",
    areaSqFt: "2,300",
    areaLabel: "2,300 sq ft",
    story:
      "Indoor-outdoor Mediterranean courtyard renovation using limewash plaster, brushed European oak millwork, and honed travertine stonework.",
    tags: ["Warm Minimalist", "Bespoke Millwork"],
    photos: [
      { id: "case-5-cover", src: IMAGES.penthouse, label: "Cover Photo" },
      {
        id: "case-5-kitchen",
        src: IMAGES.limestoneKitchen,
        label: "Kitchen",
      },
      { id: "case-5-suite", src: IMAGES.oakSuite, label: "Suite" },
    ],
    featured: true,
    briefMatches: 0,
    status: "draft",
    updatedAt: "2026-12-16",
    imageSrc: IMAGES.penthouse,
  },
];

export const PROFESSIONAL_FEE_TIERS: ProfessionalFeeTier[] = [
  {
    id: "tier-concept",
    title: "Concept & 3D Spatial Plan",
    priceLabel: "₹35,000+",
    description: "Floorplans, moodboards, and 3D renders",
  },
  {
    id: "tier-turnkey",
    title: "Full Turnkey Execution",
    priceLabel: "12% of Budget",
    description: "End-to-end civil, millwork & site supervision",
  },
  {
    id: "tier-kitchen",
    title: "Kitchen & Millwork Package",
    priceLabel: "₹45,000+",
    description: "Technical joinery & stone fabrication drawings",
  },
];

export const PROFESSIONAL_INITIAL_LEADS: ProfessionalLead[] = [
  {
    id: "lead-1",
    title: "Eixample 3BHK Living & Kitchen",
    client: "Elena Rostova",
    city: "Barcelona",
    discipline: "interior",
    budgetLabel: "₹4.5L – ₹6.0L",
    budgetMax: 600000,
    timeline: "10 Weeks",
    summary: "Full living, open kitchen millwork & lighting plan",
    tags: ["3BHK", "Kitchen"],
    posted: "2h ago",
    status: "unlocked",
    imageSrc: IMAGES.kitchen,
    briefCode: "BRF-204",
    areaLabel: "1,480 sq ft",
    scopeLine: "Full living, open kitchen millwork & lighting plan",
    quoteMeta: "Your Quote: ₹52,000 · 10 Weeks",
    pipeline: "unlocked",
    badgeLabel: "Unlocked · 1 Credit",
    badgeClass: "bg-trend-up text-on-trend-up",
  },
  {
    id: "lead-2",
    title: "Sarrià Villa Courtyard & Kitchen",
    client: "Marco Silva",
    city: "Barcelona",
    discipline: "both",
    budgetLabel: "₹7.5L – ₹9.0L",
    budgetMax: 900000,
    timeline: "14 Weeks",
    summary: "Indoor-outdoor stone island, pergola & pantry",
    tags: ["Villa", "Kitchen"],
    posted: "5h ago",
    status: "proposed",
    imageSrc: IMAGES.villa,
    briefCode: "BRF-198",
    areaLabel: "2,100 sq ft",
    scopeLine: "Indoor-outdoor stone island, pergola & pantry",
    quoteMeta: "Your Quote: ₹74,000 · 14 Weeks",
    pipeline: "awaiting-unlock",
    badgeLabel: "Quote Sent · Awaiting Unlock",
    badgeClass: "bg-sand/50 text-foreground",
  },
  {
    id: "lead-3",
    title: "Gràcia Primary Suite & Study",
    client: "Nadia Vance",
    city: "Barcelona",
    discipline: "interior",
    budgetLabel: "₹3.0L – ₹4.2L",
    budgetMax: 420000,
    timeline: "8 Weeks",
    summary: "Acoustic oak wall paneling, bespoke wardrobe & study nook",
    tags: ["Suite", "Study"],
    posted: "1d ago",
    status: "new",
    imageSrc: IMAGES.japandi,
    briefCode: "BRF-191",
    areaLabel: "680 sq ft",
    scopeLine: "Acoustic oak wall paneling, bespoke wardrobe & study nook",
    quoteMeta: "Received 1d ago",
    pipeline: "needs-quote",
    badgeLabel: "Needs Fee Quote",
    badgeClass: "bg-periwinkle/50 text-foreground",
  },
  {
    id: "lead-4",
    title: "Poblenou Boutique Studio Loft",
    client: "Sofia Lindqvist",
    city: "Barcelona",
    discipline: "both",
    budgetLabel: "₹5.5L – ₹7.0L",
    budgetMax: 700000,
    timeline: "12 Weeks",
    summary: "Hospitality showroom & natural limewash finishes",
    tags: ["Loft", "Hospitality"],
    posted: "4h ago",
    status: "new",
    imageSrc: IMAGES.loft,
    briefCode: "BRF-209",
    areaLabel: "1,120 sq ft",
    scopeLine: "Hospitality showroom & natural limewash finishes",
    quoteMeta: "Received 4h ago",
    pipeline: "needs-quote",
    badgeLabel: "Needs Fee Quote",
    badgeClass: "bg-periwinkle/50 text-foreground",
  },
  {
    id: "lead-5",
    title: "Born Heritage Apartment",
    client: "Mateo Alvarez",
    city: "Barcelona",
    discipline: "architecture",
    budgetLabel: "₹8.0L",
    budgetMax: 800000,
    timeline: "In Progress",
    summary: "Arch restoration, terrazzo flooring & custom lighting",
    tags: ["Heritage", "Apartment"],
    posted: "4d ago",
    status: "unlocked",
    imageSrc: IMAGES.coastal,
    briefCode: "BRF-182",
    areaLabel: "1,650 sq ft",
    scopeLine: "Arch restoration, terrazzo flooring & custom lighting",
    quoteMeta: "Your Quote: ₹68,000 · In Progress",
    pipeline: "unlocked",
    badgeLabel: "Unlocked · Contracted",
    badgeClass: "bg-trend-up text-on-trend-up",
  },
];

export const PROFESSIONAL_INITIAL_PROPOSALS: ProfessionalProposal[] = [
  {
    id: "prop-1",
    leadId: "lead-1",
    title: "Eixample 3BHK Living & Kitchen",
    client: "Elena Rostova",
    fee: 52000,
    timeline: "10 Weeks",
    status: "shortlisted",
    updated: "Unlocked 2h ago",
    note: "Full living, open kitchen millwork and lighting plan.",
  },
  {
    id: "prop-2",
    leadId: "lead-2",
    title: "Sarrià Villa Courtyard & Kitchen",
    client: "Marco Silva",
    fee: 74000,
    timeline: "14 Weeks",
    status: "sent",
    updated: "Sent 5h ago",
    note: "Indoor-outdoor stone island, pergola and pantry.",
  },
  {
    id: "prop-3",
    leadId: "lead-5",
    title: "Born Heritage Apartment",
    client: "Mateo Alvarez",
    fee: 68000,
    timeline: "In Progress",
    status: "won",
    updated: "Contracted 4d ago",
    note: "Arch restoration, terrazzo flooring and custom lighting.",
  },
];

export const PROFESSIONAL_CLIENT_KPIS: ProfessionalClientKpi[] = [
  {
    id: "active-commissions",
    label: "Active Commissions",
    value: "6",
    badge: "4 in design",
    badgeClass: "bg-trend-up text-on-trend-up",
  },
  {
    id: "pending-sign-offs",
    label: "Pending Sign-offs",
    value: "3",
    badge: "Due this week",
    badgeClass: "bg-sand/50 text-foreground",
  },
  {
    id: "collected-tranches",
    label: "Collected Tranches",
    value: "₹3.6L",
    badge: "75% collected",
    badgeClass: "bg-trend-up text-on-trend-up",
  },
];

export const PROFESSIONAL_INITIAL_COMMISSIONS: ProfessionalCommission[] = [
  {
    id: "commission-1",
    client: "Elena Rostova",
    initials: "ER",
    avatarClass: "bg-primary text-primary-foreground",
    project: "Eixample 3BHK Living & Kitchen",
    milestone: "Schematic 3D Review",
    nextStep: "Next: Material Board · Tue",
    feeLabel: "Fee Paid",
    feeValue: "₹52K / ₹1.8L",
    progress: 30,
    progressClass: "bg-sage",
    phase: "design",
    statusLabel: "In Design",
    statusClass: "bg-sage-tint text-on-sage-tint",
  },
  {
    id: "commission-2",
    client: "Marco Silva",
    initials: "MS",
    avatarClass: "bg-sage text-secondary-foreground",
    project: "Sarrià Villa Courtyard",
    milestone: "1-Credit Unlocked",
    nextStep: "Next: Site Measurement",
    feeLabel: "Quoted Fee",
    feeValue: "₹74K · Pending Sign",
    progress: 12,
    progressClass: "bg-sand",
    phase: "unlocked",
    statusLabel: "Unlocked",
    statusClass: "bg-sand/50 text-foreground",
  },
  {
    id: "commission-3",
    client: "Nadia Vance",
    initials: "NV",
    avatarClass: "bg-tertiary text-on-tertiary",
    project: "Gràcia Primary Suite & Study",
    milestone: "Millwork Drawings",
    nextStep: "Next: Joinery Sign-off",
    feeLabel: "Fee Paid",
    feeValue: "₹68K / ₹95K",
    progress: 72,
    progressClass: "bg-sage",
    phase: "design",
    statusLabel: "In Design",
    statusClass: "bg-sage-tint text-on-sage-tint",
  },
  {
    id: "commission-4",
    client: "Mateo Alvarez",
    initials: "MA",
    avatarClass: "bg-mist text-foreground",
    project: "Born Heritage Apartment",
    milestone: "Final Snag Walkthrough",
    nextStep: "Next: Keys Handover · Fri",
    feeLabel: "Fee Paid",
    feeValue: "₹2.4L / ₹2.4L",
    progress: 100,
    progressClass: "bg-sage",
    phase: "handover",
    statusLabel: "Handover",
    statusClass: "bg-trend-up text-on-trend-up",
  },
];

export const PROFESSIONAL_INITIAL_PROJECTS: ProfessionalProject[] = [
  {
    id: "proj-1",
    title: "Born Apartment Refresh",
    client: "Lucia Romero",
    city: "Barcelona",
    stage: "Joinery install",
    progress: 68,
    value: 41000,
    status: "active",
    nextVisit: "Thu 11:00",
    imageSrc: IMAGES.loft,
  },
  {
    id: "proj-2",
    title: "Les Corts Courtyard House",
    client: "Priya Shah",
    city: "Barcelona",
    stage: "Concept review",
    progress: 32,
    value: 126000,
    status: "review",
    nextVisit: "Mon 16:30",
    imageSrc: IMAGES.villa,
  },
  {
    id: "proj-3",
    title: "Eixample Clinic Reception",
    client: "Nord Clinic",
    city: "Barcelona",
    stage: "Handover",
    progress: 94,
    value: 54000,
    status: "active",
    nextVisit: "Fri 09:30",
    imageSrc: IMAGES.office,
  },
];

export const PROFESSIONAL_INITIAL_ACTIVITY: ProfessionalActivity[] = [
  {
    id: "act-1",
    title: "Proposal shortlisted",
    meta: "Sarrià Family Kitchen · 3h ago",
    amountLabel: "₹36,500",
    tone: "positive",
    imageSrc: IMAGES.coastal,
  },
  {
    id: "act-2",
    title: "Lead unlocked",
    meta: "Eixample 3BHK Living & Kitchen · 6h ago",
    amountLabel: "1 credit",
    tone: "neutral",
    imageSrc: IMAGES.kitchen,
  },
  {
    id: "act-3",
    title: "Site visit confirmed",
    meta: "Born Apartment Refresh · Yesterday",
    amountLabel: "Thu 11:00",
    tone: "warning",
    imageSrc: IMAGES.loft,
  },
  {
    id: "act-4",
    title: "Project won",
    meta: "Born Apartment Refresh · 4d ago",
    amountLabel: "₹41,000",
    tone: "positive",
    imageSrc: IMAGES.loft,
  },
];

export const PROFESSIONAL_INITIAL_REQUESTS: ProfessionalRequest[] = [
  {
    id: "req-1",
    title: "Approve oak sample",
    project: "Born Apartment Refresh",
    when: "Due today",
    client: "Lucia Romero",
    status: "open",
  },
  {
    id: "req-2",
    title: "Courtyard concept review",
    project: "Les Corts Courtyard House",
    when: "Mon 16:30",
    client: "Priya Shah",
    status: "scheduled",
  },
  {
    id: "req-3",
    title: "Handover walkthrough",
    project: "Eixample Clinic Reception",
    when: "Fri 09:30",
    client: "Nord Clinic",
    status: "scheduled",
  },
];

export const PROFESSIONAL_WEEKLY_PIPELINE: ProfessionalWeekPoint[] = [
  { day: "Mon", value: 2 },
  { day: "Tue", value: 3 },
  { day: "Wed", value: 1 },
  { day: "Thu", value: 5 },
  { day: "Fri", value: 4 },
  { day: "Sat", value: 2 },
  { day: "Sun", value: 1 },
];

export interface ProfessionalDashboardKpi {
  id: string;
  label: string;
  value: string;
  trend: string;
  hint: string;
  icon: string;
  iconWrapClass: string;
}

export interface ProfessionalDashboardBar {
  day: string;
  heightClass: string;
  emphasized?: boolean;
  outlined?: boolean;
  tooltipAmount?: string;
  tooltipDetail?: string;
}

export interface ProfessionalDashboardNotification {
  id: string;
  title: string;
  detail: string;
  time: string;
  icon: string;
  iconWrapClass: string;
  unread: boolean;
}

export interface ProfessionalDashboardDonutSegment {
  id: string;
  stroke: string;
  dasharray: string;
  dashoffset: string;
}

export interface ProfessionalDashboardBrief {
  id: string;
  title: string;
  meta: string;
  amount: string;
  imageSrc: string;
}

export interface ProfessionalDashboardMilestone {
  id: string;
  title: string;
  briefId: string;
  detail: string;
  client: string;
  initials: string;
  icon: string;
  iconClass: string;
  avatarClass: string;
}

export const PROFESSIONAL_DASHBOARD_KPIS: ProfessionalDashboardKpi[] = [
  {
    id: "open-briefs",
    label: "Open Quote Briefs",
    value: "24",
    trend: "18%",
    hint: "Last month total 20",
    icon: "assignment",
    iconWrapClass: "bg-surface-container text-foreground",
  },
  {
    id: "proposals-sent",
    label: "Proposals Sent",
    value: "14",
    trend: "25%",
    hint: "6 unlocked by clients",
    icon: "send",
    iconWrapClass: "bg-surface-container text-foreground",
  },
  {
    id: "contracted-value",
    label: "Contracted Value",
    value: "₹4.8L",
    trend: "22%",
    hint: "Last month ₹3.9L",
    icon: "payments",
    iconWrapClass: "bg-sand/40 text-foreground",
  },
];

export const PROFESSIONAL_DASHBOARD_WEEKLY_BARS: ProfessionalDashboardBar[] = [
  { day: "Mon", heightClass: "h-[58%]" },
  { day: "Tue", heightClass: "h-[68%]" },
  { day: "Wed", heightClass: "h-[68%]", outlined: true },
  {
    day: "Thu",
    heightClass: "h-[88%]",
    emphasized: true,
    tooltipAmount: "₹52,000",
    tooltipDetail: "Thu · 3 Unlocked",
  },
  { day: "Fri", heightClass: "h-[68%]" },
  { day: "Sat", heightClass: "h-[68%]" },
  { day: "Sun", heightClass: "h-[64%]" },
];

export const PROFESSIONAL_DASHBOARD_MONTHLY_BARS: ProfessionalDashboardBar[] = [
  { day: "W1", heightClass: "h-[52%]" },
  { day: "W2", heightClass: "h-[64%]" },
  { day: "W3", heightClass: "h-[72%]", outlined: true },
  {
    day: "W4",
    heightClass: "h-[88%]",
    emphasized: true,
    tooltipAmount: "₹52,000",
    tooltipDetail: "W4 · 3 Unlocked",
  },
  { day: "W5", heightClass: "h-[60%]" },
  { day: "W6", heightClass: "h-[48%]" },
  { day: "W7", heightClass: "h-[56%]" },
];

export const PROFESSIONAL_DASHBOARD_PIPELINE = [
  { id: "homes", label: "3BHK Homes", colorClass: "bg-sage-tint" },
  { id: "kitchens", label: "Kitchens", colorClass: "bg-sand" },
  { id: "villas", label: "Villas", colorClass: "bg-mist" },
  { id: "hospitality", label: "Hospitality", colorClass: "bg-periwinkle" },
] as const;

export const PROFESSIONAL_DASHBOARD_DONUT_TOTAL = "₹4.85L";

export const PROFESSIONAL_DASHBOARD_DONUT_SEGMENTS: ProfessionalDashboardDonutSegment[] =
  [
    {
      id: "homes",
      stroke: "var(--donut-sage)",
      dasharray: "124 289",
      dashoffset: "0",
    },
    {
      id: "kitchens",
      stroke: "var(--donut-sand)",
      dasharray: "60 289",
      dashoffset: "-128",
    },
    {
      id: "villas",
      stroke: "var(--donut-mist)",
      dasharray: "45 289",
      dashoffset: "-192",
    },
    {
      id: "hospitality",
      stroke: "var(--donut-periwinkle)",
      dasharray: "44 289",
      dashoffset: "-241",
    },
  ];

export const PROFESSIONAL_DASHBOARD_NOTIFICATIONS: ProfessionalDashboardNotification[] =
  [
    {
      id: "notif-unlock",
      title: "Elena Rostova unlocked proposal",
      detail: "Eixample 3BHK · Site visit requested for Tue 11 AM",
      time: "12m ago",
      icon: "lock_open",
      iconWrapClass: "bg-sage-tint/70 text-sage",
      unread: true,
    },
    {
      id: "notif-brief",
      title: "New matching brief · Gràcia Suite",
      detail: "Nadia Vance · ₹34K–₹42K budget · Needs fee quote",
      time: "2h ago",
      icon: "assignment",
      iconWrapClass: "bg-sand/45 text-foreground",
      unread: true,
    },
    {
      id: "notif-viewed",
      title: "Marco Silva viewed fee breakdown",
      detail: "Sarrià Villa Courtyard · 1-credit unlock pending",
      time: "5h ago",
      icon: "visibility",
      iconWrapClass: "bg-surface-container text-muted-foreground",
      unread: false,
    },
    {
      id: "notif-payment",
      title: "Milestone payment cleared",
      detail: "Contract #INT-409 · ₹1.2L schematic design",
      time: "1d ago",
      icon: "payments",
      iconWrapClass: "bg-surface-container text-sage",
      unread: false,
    },
  ];

export const PROFESSIONAL_DASHBOARD_BRIEFS: ProfessionalDashboardBrief[] = [
  {
    id: "brief-eixample",
    title: "Eixample 3BHK Living & Kitchen",
    meta: "Elena Rostova · 2h ago",
    amount: "₹52K",
    imageSrc:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=160&h=160&q=80",
  },
  {
    id: "brief-sarria",
    title: "Sarrià Villa Courtyard",
    meta: "Marco Silva · 5h ago",
    amount: "₹74K",
    imageSrc:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=160&h=160&q=80",
  },
  {
    id: "brief-gracia",
    title: "Gràcia Primary Suite & Study",
    meta: "Nadia Vance · 1d ago",
    amount: "₹34K",
    imageSrc:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=160&h=160&q=80",
  },
];

export const PROFESSIONAL_DASHBOARD_MILESTONES: ProfessionalDashboardMilestone[] =
  [
    {
      id: "ms-1",
      title: "Unlocked | Eixample 3BHK",
      briefId: "Brief ID: BRF-204",
      detail: "Site Visit Requested",
      client: "Elena Rostova",
      initials: "ER",
      icon: "lock_open",
      iconClass: "text-sage",
      avatarClass: "bg-primary text-primary-foreground",
    },
    {
      id: "ms-2",
      title: "Awaiting Unlock | Sarrià Villa",
      briefId: "Brief ID: BRF-198",
      detail: "Quote Sent · 1 Credit",
      client: "Marco Silva",
      initials: "MS",
      icon: "schedule",
      iconClass: "text-muted-foreground",
      avatarClass: "bg-sage text-secondary-foreground",
    },
    {
      id: "ms-3",
      title: "Enquiry | Gràcia Suite",
      briefId: "Brief ID: BRF-191",
      detail: "Needs Fee Quote",
      client: "Nadia Vance",
      initials: "NV",
      icon: "architecture",
      iconClass: "text-foreground",
      avatarClass: "bg-tertiary text-on-tertiary",
    },
  ];

export interface ProfessionalAnalyticsKpi {
  id: string;
  label: string;
  value: string;
  trend: string;
  hint: string;
  icon: string;
  iconWrapClass: string;
  trendIcon?: string;
}

export interface ProfessionalAnalyticsBar {
  month: string;
  heightClass: string;
  emphasized?: boolean;
}

export interface ProfessionalAnalyticsFunnelStep {
  id: string;
  label: string;
  detail: string;
  widthClass: string;
  barClass: string;
}

export interface ProfessionalAnalyticsScopeRow {
  id: string;
  scope: string;
  quotesSent: string;
  clientUnlocks: string;
  unlockRate: string;
  contractedValue: string;
  highlightRate: boolean;
}

export const PROFESSIONAL_ANALYTICS_KPIS: ProfessionalAnalyticsKpi[] = [
  {
    id: "unlock-conversion",
    label: "Unlock Conversion",
    value: "42.8%",
    trend: "6.2%",
    hint: "14 of 33 quotes",
    icon: "lock_open",
    iconWrapClass: "bg-surface-container text-foreground",
  },
  {
    id: "avg-proposal-fee",
    label: "Avg. Proposal Fee",
    value: "₹48.5K",
    trend: "11%",
    hint: "Up from ₹43.6K",
    icon: "request_quote",
    iconWrapClass: "bg-surface-container text-foreground",
  },
  {
    id: "avg-response-time",
    label: "Avg. Response Time",
    value: "3.4h",
    trend: "Top 10%",
    hint: "Faster unlocks",
    icon: "timer",
    iconWrapClass: "bg-sand/40 text-foreground",
    trendIcon: "bolt",
  },
];

export const PROFESSIONAL_ANALYTICS_FEE_BARS: ProfessionalAnalyticsBar[] = [
  { month: "Jul", heightClass: "h-[48%]" },
  { month: "Aug", heightClass: "h-[56%]" },
  { month: "Sep", heightClass: "h-[64%]" },
  { month: "Oct", heightClass: "h-[60%]" },
  { month: "Nov", heightClass: "h-[74%]" },
  { month: "Dec", heightClass: "h-[90%]", emphasized: true },
];

export const PROFESSIONAL_ANALYTICS_FEE_RANGE = "Jul – Dec 2026";

export const PROFESSIONAL_ANALYTICS_FUNNEL: ProfessionalAnalyticsFunnelStep[] =
  [
    {
      id: "briefs-matched",
      label: "Briefs Matched",
      detail: "48 briefs (100%)",
      widthClass: "w-full",
      barClass: "bg-sage-tint",
    },
    {
      id: "proposals-submitted",
      label: "Proposals Submitted",
      detail: "33 quotes (68.7%)",
      widthClass: "w-[69%]",
      barClass: "bg-sand",
    },
    {
      id: "client-unlocks",
      label: "1-Credit Unlocked by Client",
      detail: "14 unlocks (42.8%)",
      widthClass: "w-[43%]",
      barClass: "bg-mist",
    },
    {
      id: "signed-contracts",
      label: "Signed Contracts",
      detail: "6 projects (18.2%)",
      widthClass: "w-[22%]",
      barClass: "bg-sage",
    },
  ];

export const PROFESSIONAL_ANALYTICS_SCOPE_ROWS: ProfessionalAnalyticsScopeRow[] =
  [
    {
      id: "homes",
      scope: "3BHK Homes",
      quotesSent: "14",
      clientUnlocks: "7",
      unlockRate: "50.0%",
      contractedValue: "₹2.15L",
      highlightRate: true,
    },
    {
      id: "kitchens",
      scope: "Kitchens & Millwork",
      quotesSent: "9",
      clientUnlocks: "4",
      unlockRate: "44.4%",
      contractedValue: "₹1.12L",
      highlightRate: true,
    },
    {
      id: "villas",
      scope: "Villas & Courtyards",
      quotesSent: "6",
      clientUnlocks: "2",
      unlockRate: "33.3%",
      contractedValue: "₹0.96L",
      highlightRate: false,
    },
    {
      id: "hospitality",
      scope: "Boutique Hospitality",
      quotesSent: "4",
      clientUnlocks: "1",
      unlockRate: "25.0%",
      contractedValue: "₹0.62L",
      highlightRate: false,
    },
  ];
