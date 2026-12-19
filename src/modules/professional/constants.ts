import type {
  ProfessionalBriefFilter,
  ProfessionalCommissionFilter,
  ProfessionalPortfolioFilter,
  ProfessionalPortfolioSort,
} from "@/modules/professional/types";

export const PROFESSIONAL_DESKTOP_NAV = [
  { href: "/professional", label: "Dashboard", icon: "grid_view" },
  {
    href: "/professional/leads",
    label: "Incoming Briefs & Proposals",
    icon: "badge",
  },
  {
    href: "/professional/proposals",
    label: "Proposal Analytics",
    icon: "bar_chart",
  },
  {
    href: "/professional/profile",
    label: "Studio Portfolio",
    icon: "apartment",
  },
  {
    href: "/professional/projects",
    label: "Clients & Milestones",
    icon: "group",
  },
] as const;

export const PROFESSIONAL_MOBILE_NAV = [
  { href: "/professional", label: "Studio Dashboard", icon: "grid_view" },
  { href: "/professional/leads", label: "Briefs & Proposals", icon: "badge" },
  {
    href: "/professional/profile",
    label: "Studio Portfolio",
    icon: "apartment",
  },
  { href: "/professional/projects", label: "Clients", icon: "group" },
] as const;

export const PROFESSIONAL_WORKING_MODEL_STEPS = [
  "Homeowners post quote briefs from their CRM.",
  "Studios unlock a brief, then send a fee proposal.",
  "Homeowners spend a credit to unlock the proposal details.",
  "Shortlisted studios move into site visits and active commissions.",
] as const;

export const PROFESSIONAL_SIDEBAR_COPY = {
  brand: "Interia",
  brandSubtitle: "Studio CRM",
  settings: "Studio Settings",
  settingsEyebrow: "Public identity",
  logout: "Log out",
  help: "Working Model Guide",
  profileAriaLabel: "Open studio settings",
  navigationLabel: "Studio CRM navigation",
  desktopViewsLabel: "Studio CRM views",
  mobileViewsLabel: "Mobile studio views",
  dashboardAriaLabel: "Interia Design Studio Dashboard",
} as const;

export const PROFESSIONAL_HEADER_DEFAULTS = {
  subtitle:
    "Track incoming homeowner briefs, proposal unlocks, and active studio commissions",
  searchLabel: "Search briefs or clients",
  searchPlaceholder: "Search briefs, clients...",
} as const;

export const PROFESSIONAL_PAGE_COPY = {
  dashboard: {
    metadataTitle: "Architect & Interior Studio — CRM Dashboard",
    analyticsAriaLabel: "Revenue and pipeline analytics",
  },
  leads: {
    metadataTitle: "Incoming Briefs & Proposals",
    title: "Incoming Briefs & Proposals",
    subtitle:
      "Review homeowner briefs, submit fee quotes, and track 1-credit unlocks",
    listAriaLabel: "Homeowner project briefs",
  },
  analytics: {
    metadataTitle: "Proposal Analytics",
    title: "Proposal & Revenue Analytics",
    subtitle:
      "Track quote-to-unlock conversion, fee velocity, and project type performance",
    searchLabel: "Search metrics or scopes",
  },
  projects: {
    metadataTitle: "Active Clients & Milestones",
    title: "Active Clients & Milestones",
    subtitle:
      "Track unlocked homeowners, design phase sign-offs, and fee tranches",
    searchLabel: "Search clients or projects",
    summaryAriaLabel: "Client pipeline summary",
    commissionsHeading: "Client Commissions",
    empty: "No commissions match this phase or search.",
  },
  portfolio: {
    metadataTitle: "Manage Portfolios",
    title: "Manage Portfolios",
    subtitle:
      "Organize published case studies, control homeowner visibility, and track brief matches",
    searchLabel: "Search portfolio projects",
    searchPlaceholder: "Search projects, scopes...",
  },
  portfolioUpload: {
    metadataTitle: "Upload Portfolio Project",
    editMetadataTitle: "Edit Portfolio Project",
    createTitle: "Upload Portfolio Project",
    editTitle: "Edit Portfolio Project",
    subtitle:
      "Add high-resolution project photography, scope details, and budget range for homeowner matching",
    backLabel: "Back to Manage Portfolios",
    notFound: "This portfolio project could not be found.",
    saveDraft: "Save Draft",
    publish: "Publish Portfolio",
  },
  settings: {
    metadataTitle: "Studio Settings",
    title: "Studio Settings",
    subtitle: "Update your studio identity and contact details",
  },
} as const;

export const PROFESSIONAL_BRIEF_FILTERS: {
  id: ProfessionalBriefFilter;
  label: string;
}[] = [
  { id: "all", label: "All Briefs" },
  { id: "needs-quote", label: "Needs Quote" },
  { id: "awaiting-unlock", label: "Awaiting Unlock" },
  { id: "unlocked", label: "Unlocked" },
];

export const PROFESSIONAL_COMMISSION_FILTERS: {
  id: ProfessionalCommissionFilter;
  label: string;
}[] = [
  { id: "all", label: "All" },
  { id: "design", label: "In Design" },
  { id: "unlocked", label: "Unlocked" },
  { id: "handover", label: "Handover" },
];

export const PROFESSIONAL_PORTFOLIO_FILTERS: {
  id: ProfessionalPortfolioFilter;
  label: string;
}[] = [
  { id: "all", label: "All" },
  { id: "published", label: "Published" },
  { id: "draft", label: "Drafts" },
];

export const PROFESSIONAL_PORTFOLIO_SORT_OPTIONS: {
  id: ProfessionalPortfolioSort;
  label: string;
}[] = [
  { id: "matches", label: "Sort: Most Matched" },
  { id: "updated", label: "Sort: Recently Updated" },
  { id: "budget", label: "Sort: Highest Budget" },
];

export const PROFESSIONAL_CHART_PERIODS = [
  { id: "weekly", label: "Weekly" },
  { id: "monthly", label: "Monthly" },
] as const;

export const PROFESSIONAL_CREDIT_PACKS = [
  { amount: 1, label: "1 Credit", price: "₹499" },
  { amount: 5, label: "5 Credits", price: "₹1,999" },
  { amount: 10, label: "10 Credits", price: "₹3,499" },
] as const;

export const PROFESSIONAL_PORTFOLIO_SCOPES = [
  "3BHK Homes",
  "Kitchens & Millwork",
  "Villas & Courtyards",
  "Boutique Hospitality",
] as const;

export const PROFESSIONAL_PORTFOLIO_TAGS = [
  "Warm Minimalist",
  "Bespoke Millwork",
  "Limestone",
  "Indoor-Outdoor",
] as const;

export const PROFESSIONAL_PORTFOLIO_PHOTO_LIMIT = 12;
export const PROFESSIONAL_PORTFOLIO_PHOTO_MAX_BYTES = 15 * 1024 * 1024;
export const PROFESSIONAL_LEADS_PER_PAGE = 4;
export const PROFESSIONAL_PROPOSALS_PER_PAGE = 5;

export const PROFESSIONAL_DEFAULT_PROPOSAL_BRIEF =
  "Gràcia Primary Suite & Study";
export const PROFESSIONAL_DEFAULT_PORTFOLIO_SCOPE = "3BHK Homes";
export const PROFESSIONAL_DEFAULT_PROPOSALS_SENT = 14;

export const PROFESSIONAL_MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

export const PROFESSIONAL_SECTION_COPY = {
  pipelineChart: "Proposal & Fee Activity",
  workMixChart: "Pipeline Breakdown",
  workMixAction: "See Details",
  activityList: "Incoming Client Briefs",
  activityAction: "+ Submit Quote",
  requestList: "Proposal Unlocks & Site Requests",
  requestAction: "Live Client Flow",
  feeVelocity: "Monthly Contracted Fees",
  conversionFunnel: "Lead-to-Contract Funnel",
  scopeTable: "Performance by Project Scope",
  scopeEmpty: "No project scopes match this search.",
  photography: "Project Photography",
  specifications: "Project Specifications",
  discovery: "Discovery & Tags",
  preview: "Homeowner Card Preview",
  untitledProject: "Untitled Project",
  previewFallback: "Add scope, budget, and area",
  featureOnProfile: "Feature on studio profile",
  portfolioEmpty: "No portfolio projects match this filter.",
  kpiStripAriaLabel: "Studio performance metrics",
  analyticsKpiAriaLabel: "Conversion metrics",
  portfolioSummaryAriaLabel: "Portfolio summary",
  briefFiltersAriaLabel: "Brief filters",
  briefStatusAriaLabel: "Filter by proposal status",
  commissionPhaseAriaLabel: "Filter commissions by phase",
  portfolioControlsAriaLabel: "Portfolio controls",
  portfolioFilterAriaLabel: "Filter portfolio projects",
  portfolioSortAriaLabel: "Sort portfolio projects",
  chartPeriodAriaLabel: "Select chart period",
  notificationsAriaLabel: "Notifications",
  notificationFilterAriaLabel: "Filter notifications",
  draftProposal: "Draft Fee Proposal",
  uploadPortfolio: "Upload Portfolio",
} as const;

export const PROFESSIONAL_MODAL_COPY = {
  proposalTitle: "Submit Studio Proposal",
  proposalEyebrow: "Respond to Homeowner Brief",
  buyCreditsTitle: "Buy Credits",
  buyCreditsEyebrow: "Unlock homeowner briefs",
  buyCreditsBody: "Choose a pack to add credits to your studio balance.",
  confirmPurchase: "Confirm Purchase",
} as const;

export const PROFESSIONAL_CREDITS_COPY = {
  ariaLabel: "Studio credits",
  label: "Studio credits",
  buy: "Buy Credits",
} as const;

export const PROFESSIONAL_PORTFOLIO_KPI_COPY = {
  published: {
    label: "Published Case Studies",
    badge: "Live on Discovery",
    badgeClass: "bg-trend-up text-on-trend-up",
  },
  drafts: {
    label: "Saved Drafts",
    badge: "Ready to Publish",
    badgeClass: "bg-sand/50 text-foreground",
  },
  matches: {
    label: "Total Brief Matches",
    badge: "+24% this month",
    badgeClass: "bg-sage-tint text-on-sage-tint",
  },
} as const;

export const PROFESSIONAL_CHART_AXIS_LABELS = [
  "₹60k",
  "₹45k",
  "₹30k",
  "₹15k",
  "₹0",
] as const;

export const PROFESSIONAL_PROPOSAL_FORM_COPY = {
  briefLabel: "Client Brief",
  feeLabel: "Quoted Fee (₹)",
  timelineLabel: "Timeline",
  scopeLabel: "Scope Summary (visible after 1-credit unlock)",
  feePlaceholder: "e.g., 34,000",
  leadsFeePlaceholder: "e.g., 38,000",
  timelinePlaceholder: "e.g., 8 Weeks",
  scopePlaceholder:
    "Includes 3D spatial layouts, custom millwork drawings, and weekly site visits...",
  cancel: "Cancel",
  submit: "Send Proposal",
} as const;

export const PROFESSIONAL_PROFILE_FORM_COPY = {
  studioName: "Studio name",
  firstName: "First name",
  lastName: "Last name",
  city: "City",
  email: "Email",
  phone: "Phone",
  save: "Save Profile",
} as const;

export const PROFESSIONAL_PORTFOLIO_FORM_COPY = {
  title: "Project Title",
  scope: "Scope Category",
  location: "Location",
  area: "Built Area (sq ft)",
  budget: "Total Project Budget (₹)",
  story: "Design Brief & Material Notes",
  dropzoneTitle: "Drag & drop project photos, or browse",
  dropzoneHint: "JPG or PNG up to 15 MB · Recommended 1600 × 1200 px",
  coverPhoto: "Cover Photo",
} as const;

export const PROFESSIONAL_PORTFOLIO_TABLE_COPY = {
  project: "Project",
  scope: "Scope",
  budget: "Budget",
  matches: "Matches",
  status: "Status",
  actions: "Actions",
  published: "Published",
  draft: "Draft",
  edit: "Edit",
} as const;

export const PROFESSIONAL_SCOPE_TABLE_COPY = {
  scope: "Project Scope",
  quotesSent: "Quotes Sent",
  clientUnlocks: "Client Unlocks",
  unlockRate: "Unlock Rate",
  contractedValue: "Contracted Value",
} as const;

export const PROFESSIONAL_NOTIFICATION_COPY = {
  title: "Notifications",
  buttonLabel: "Studio notifications",
  markAllRead: "Mark all read",
  all: "All",
  unread: "Unread",
  caughtUp: "All caught up",
  emptyUnread: "No unread notifications.",
} as const;

export const PROFESSIONAL_BRIEF_CARD_COPY = {
  confirmSiteVisit: "Confirm Site Visit",
  viewClient: "View Client",
  editFeeQuote: "Edit Fee Quote",
  submitProposal: "Submit Proposal",
  openMilestones: "Open Milestones",
} as const;

export const PROFESSIONAL_TOAST_COPY = {
  proposalMissingFields:
    "Add the brief, fee, and timeline to send this proposal.",
  proposalSent: "Proposal sent to the homeowner pipeline.",
  proposalMissingBrief: "Choose a matching homeowner brief.",
  proposalMissingFee: "Add a fee and timeline to send this proposal.",
  portfolioVisibilityUpdated: "Portfolio visibility updated.",
  portfolioDeleted: "Project removed from the portfolio.",
  portfolioTitleRequired: "Add a project title before saving.",
  portfolioPublishRequired: "Add a scope and budget before publishing.",
  portfolioSaveFailed: "This portfolio project could not be saved.",
  portfolioPublished: "Portfolio project published.",
  portfolioDraftSaved: "Portfolio draft saved.",
  profileUpdated: "Studio profile updated.",
  photoLimit: "You can add up to 12 project photos.",
  photoType: "Use JPG or PNG photos only.",
  photoSize: "Each photo must be 15 MB or smaller.",
  photoFailed: "This photo could not be added.",
} as const;
