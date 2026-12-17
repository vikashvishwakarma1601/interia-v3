export const DESIGNER_LISTING_META = {
  pageTitle: "Find Your Designer",
  pageDescription:
    "Browse verified professionals and match by style, budget, and location.",
  searchPlaceholder: "Search by name, style, or location...",
} as const;

export const DESIGNER_QUICK_FILTER_PILLS = [
  { id: "all", label: "All Designers", styles: [] as const },
  {
    id: "modern-minimal",
    label: "Modern Minimal",
    styles: ["modern minimal"] as const,
  },
  { id: "japandi", label: "Japandi", styles: ["japandi"] as const },
  {
    id: "mid-century",
    label: "Mid-Century",
    styles: ["mid-century"] as const,
  },
  { id: "industrial", label: "Industrial", styles: ["industrial"] as const },
  { id: "boho", label: "Boho", styles: ["boho"] as const },
] as const;

export const LOCATION_OPTIONS = [
  { value: "all", label: "All Locations" },
  { value: "barcelona", label: "Barcelona, Spain" },
  { value: "madrid", label: "Madrid, Spain" },
  { value: "lisbon", label: "Lisbon, Portugal" },
] as const;

export const SORT_OPTIONS = [
  { value: "recommended", label: "Recommended" },
  { value: "rating", label: "Highest Rated" },
  { value: "budget-low", label: "Budget: Low to High" },
  { value: "experience", label: "Most Experienced" },
] as const;

export const PROJECT_TYPE_OPTIONS = [
  { value: "residential", label: "Residential" },
  { value: "commercial", label: "Commercial" },
  { value: "hospitality", label: "Hospitality" },
] as const;

export const DESIGN_STYLE_OPTIONS = [
  "Modern",
  "Minimalist",
  "Industrial",
  "Scandinavian",
  "Boho",
] as const;

export const DESIGNERS_PER_PAGE = 12;

const COVERS = {
  interia:
    "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=80",
  coastline:
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80",
  verde:
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
  kanso:
    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=80",
  solis:
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1400&q=80",
  forma:
    "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80",
  living:
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
  dining:
    "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80",
  lounge:
    "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=900&q=80",
} as const;

export interface DesignerCardData {
  id: string;
  name: string;
  location: string;
  locationKey: string;
  city: string;
  yearsExperience: number;
  rating: number;
  reviewCount: number;
  projectCount: number;
  isVerified: boolean;
  isPromoted: boolean;
  promotionLabel?: string;
  estimatedBudget: number;
  avatarSrc?: string;
  avatarFallback: string;
  coverAlt: string;
  portfolioSrcs: [string, string, string];
  moreProjectsCount: number;
  projectTypes: readonly string[];
  styles: readonly string[];
  /** Lowercase phrase bag used by style pills and search. */
  styleKeywords: string;
  profileHref: string;
  recommendedRank: number;
}

export interface FeaturedStudio {
  id: string;
  name: string;
  shortName: string;
  city: string;
  rating: number;
  imageSrc: string;
  imageAlt: string;
}

export const FEATURED_STUDIOS: readonly FeaturedStudio[] = [
  {
    id: "interia-design-studio",
    name: "Interia Design Studio",
    shortName: "Interia Studio",
    city: "Barcelona",
    rating: 4.9,
    imageSrc: COVERS.interia,
    imageAlt: "Interia Design Studio living room",
  },
  {
    id: "kanso-atelier",
    name: "Kanso Atelier",
    shortName: "Kanso Atelier",
    city: "Madrid",
    rating: 4.8,
    imageSrc: COVERS.kanso,
    imageAlt: "Kanso Atelier dining space",
  },
  {
    id: "coastline-studio",
    name: "Coastline Studio",
    shortName: "Coastline Studio",
    city: "Barcelona",
    rating: 4.6,
    imageSrc: COVERS.coastline,
    imageAlt: "Coastline Studio interior",
  },
  {
    id: "atelier-verde",
    name: "Atelier Verde",
    shortName: "Atelier Verde",
    city: "Lisbon",
    rating: 4.9,
    imageSrc: COVERS.verde,
    imageAlt: "Atelier Verde lounge",
  },
] as const;

export const DESIGNER_CARD_ITEMS: DesignerCardData[] = [
  {
    id: "interia-design-studio",
    name: "Interia Design Studio",
    location: "Barcelona, Spain",
    locationKey: "barcelona",
    city: "Barcelona",
    yearsExperience: 12,
    rating: 4.9,
    reviewCount: 127,
    projectCount: 48,
    isVerified: true,
    isPromoted: true,
    promotionLabel: "Promoted · 18h left",
    estimatedBudget: 38000,
    avatarSrc: COVERS.interia,
    avatarFallback: "ID",
    coverAlt: "Interia Design Studio minimalist living space",
    portfolioSrcs: [COVERS.interia, COVERS.living, COVERS.dining],
    moreProjectsCount: 15,
    projectTypes: ["residential"],
    styles: ["Modern", "Minimalist"],
    styleKeywords: "modern minimal minimalist",
    recommendedRank: 1,
    profileHref: "/designer/1",
  },
  {
    id: "coastline-studio",
    name: "Coastline Studio",
    location: "Barcelona, Spain",
    locationKey: "barcelona",
    city: "Barcelona",
    yearsExperience: 7,
    rating: 4.6,
    reviewCount: 52,
    projectCount: 24,
    isVerified: true,
    isPromoted: false,
    estimatedBudget: 22000,
    avatarSrc: COVERS.coastline,
    avatarFallback: "CS",
    coverAlt: "Coastline Studio coastal boho living space",
    portfolioSrcs: [COVERS.coastline, COVERS.lounge, COVERS.living],
    moreProjectsCount: 6,
    projectTypes: ["residential"],
    styles: ["Boho", "Modern"],
    styleKeywords: "boho modern minimal",
    recommendedRank: 2,
    profileHref: "/designer/2",
  },
  {
    id: "atelier-verde",
    name: "Atelier Verde",
    location: "Lisbon, Portugal",
    locationKey: "lisbon",
    city: "Lisbon",
    yearsExperience: 10,
    rating: 4.9,
    reviewCount: 88,
    projectCount: 31,
    isVerified: true,
    isPromoted: true,
    promotionLabel: "Promoted · 6h left",
    estimatedBudget: 42000,
    avatarSrc: COVERS.verde,
    avatarFallback: "AV",
    coverAlt: "Atelier Verde hospitality courtyard lounge",
    portfolioSrcs: [COVERS.verde, COVERS.dining, COVERS.lounge],
    moreProjectsCount: 9,
    projectTypes: ["hospitality"],
    styles: ["Hospitality", "Modern Minimal"],
    styleKeywords: "modern minimal",
    recommendedRank: 3,
    profileHref: "/designer/3",
  },
  {
    id: "kanso-atelier",
    name: "Kanso Atelier",
    location: "Madrid, Spain",
    locationKey: "madrid",
    city: "Madrid",
    yearsExperience: 9,
    rating: 4.8,
    reviewCount: 74,
    projectCount: 28,
    isVerified: true,
    isPromoted: false,
    estimatedBudget: 31000,
    avatarSrc: COVERS.kanso,
    avatarFallback: "KA",
    coverAlt: "Kanso Atelier Japandi dining room",
    portfolioSrcs: [COVERS.kanso, COVERS.dining, COVERS.living],
    moreProjectsCount: 7,
    projectTypes: ["residential"],
    styles: ["Japandi", "Warm Wood"],
    styleKeywords: "japandi modern minimal",
    recommendedRank: 4,
    profileHref: "/designer/4",
  },
  {
    id: "solis-interiors",
    name: "Solis Interiors",
    location: "Madrid, Spain",
    locationKey: "madrid",
    city: "Madrid",
    yearsExperience: 8,
    rating: 4.7,
    reviewCount: 63,
    projectCount: 22,
    isVerified: true,
    isPromoted: false,
    estimatedBudget: 28000,
    avatarSrc: COVERS.solis,
    avatarFallback: "SI",
    coverAlt: "Solis Interiors mid-century lounge",
    portfolioSrcs: [COVERS.solis, COVERS.lounge, COVERS.dining],
    moreProjectsCount: 5,
    projectTypes: ["residential"],
    styles: ["Mid-Century", "Walnut"],
    styleKeywords: "mid-century",
    recommendedRank: 5,
    profileHref: "/designer/5",
  },
  {
    id: "forma-collective",
    name: "Forma Collective",
    location: "Barcelona, Spain",
    locationKey: "barcelona",
    city: "Barcelona",
    yearsExperience: 14,
    rating: 4.8,
    reviewCount: 101,
    projectCount: 40,
    isVerified: true,
    isPromoted: false,
    estimatedBudget: 48000,
    avatarSrc: COVERS.forma,
    avatarFallback: "FC",
    coverAlt: "Forma Collective industrial loft space",
    portfolioSrcs: [COVERS.forma, COVERS.living, COVERS.lounge],
    moreProjectsCount: 12,
    projectTypes: ["commercial"],
    styles: ["Industrial", "Commercial"],
    styleKeywords: "industrial modern minimal",
    recommendedRank: 6,
    profileHref: "/designer/6",
  },
];
