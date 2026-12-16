export const DESIGNER_LISTING_META = {
  pageTitle: "Designer Discovery",
  pageDescription:
    "Browse verified professionals and match by style, budget, and location.",
  searchPlaceholder: "Search by name, style, or location...",
} as const;

export const DESIGNER_QUICK_FILTER_PILLS = [
  { id: "all", label: "All Designers", styles: [] as const },
  {
    id: "modern-minimal",
    label: "Modern Minimal",
    styles: ["Modern", "Minimalist"] as const,
  },
  {
    id: "japandi",
    label: "Japandi",
    styles: ["Scandinavian", "Minimalist"] as const,
  },
  { id: "mid-century", label: "Mid-Century", styles: ["Modern"] as const },
  { id: "industrial", label: "Industrial", styles: ["Industrial"] as const },
] as const;

export const LOCATION_OPTIONS = [
  { value: "all", label: "All Locations" },
  { value: "barcelona", label: "Barcelona, Spain" },
  { value: "london", label: "London, UK" },
  { value: "stockholm", label: "Stockholm, Sweden" },
  { value: "miami", label: "Miami, USA" },
  { value: "new-york", label: "New York, USA" },
] as const;

export const SORT_OPTIONS = [
  { value: "recommended", label: "Recommended" },
  { value: "rating", label: "Highest rated" },
  { value: "experience", label: "Most experienced" },
  { value: "budget-low", label: "Budget: Low to High" },
  { value: "budget-high", label: "Budget: High to Low" },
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

export const DESIGNERS_PER_PAGE = 4;

export interface DesignerCardData {
  id: string;
  name: string;
  location: string;
  locationKey: string;
  yearsExperience: number;
  rating: number;
  reviewCount: number;
  projectCount: number;
  isVerified: boolean;
  estimatedBudget: number;
  avatarSrc?: string;
  avatarFallback: string;
  portfolioSrcs: [string, string, string];
  moreProjectsCount: number;
  projectTypes: readonly string[];
  styles: readonly string[];
  profileHref: string;
  recommendedRank: number;
}

export const DESIGNER_CARD_ITEMS: DesignerCardData[] = [
  {
    id: "elevated-living",
    name: "Chen & Co. Interiors",
    location: "London, UK",
    yearsExperience: 8,
    rating: 4.7,
    reviewCount: 84,
    projectCount: 32,
    isVerified: true,
    estimatedBudget: 28000,
    locationKey: "london",
    avatarSrc:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&q=80",
    avatarFallback: "CC",
    portfolioSrcs: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=400&q=80",
    ],
    moreProjectsCount: 8,
    projectTypes: ["residential", "hospitality"],
    styles: ["Modern", "Boho"],
    recommendedRank: 3,
    profileHref: "/designer/2",
  },
  {
    id: "minimalist-masters",
    name: "Nordic Spaces",
    location: "Stockholm, Sweden",
    yearsExperience: 15,
    rating: 5,
    reviewCount: 203,
    projectCount: 61,
    isVerified: true,
    estimatedBudget: 46000,
    locationKey: "stockholm",
    avatarSrc:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=256&q=80",
    avatarFallback: "NS",
    portfolioSrcs: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=400&q=80",
    ],
    moreProjectsCount: 22,
    projectTypes: ["residential", "commercial", "hospitality"],
    styles: ["Scandinavian", "Minimalist"],
    recommendedRank: 2,
    profileHref: "/designer/3",
  },
  {
    id: "urban-oasis",
    name: "Rivera Design Lab",
    location: "Miami, USA",
    yearsExperience: 5,
    rating: 4.5,
    reviewCount: 41,
    projectCount: 19,
    isVerified: false,
    estimatedBudget: 18000,
    locationKey: "miami",
    avatarSrc:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&q=80",
    avatarFallback: "RL",
    portfolioSrcs: [
      "https://images.unsplash.com/photo-1600607687644-c7171b42498b?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=400&q=80",
    ],
    moreProjectsCount: 5,
    projectTypes: ["residential"],
    styles: ["Industrial", "Modern"],
    recommendedRank: 4,
    profileHref: "/designer/4",
  },
  {
    id: "atelier-west",
    name: "Atelier West",
    location: "New York, USA",
    locationKey: "new-york",
    yearsExperience: 11,
    rating: 4.8,
    reviewCount: 96,
    projectCount: 37,
    isVerified: true,
    estimatedBudget: 32000,
    avatarSrc:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=256&q=80",
    avatarFallback: "AW",
    portfolioSrcs: [
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=400&q=80",
    ],
    moreProjectsCount: 10,
    projectTypes: ["commercial", "hospitality"],
    styles: ["Industrial", "Minimalist"],
    recommendedRank: 5,
    profileHref: "/designer/5",
  },
  {
    id: "studio-noir",
    name: "Interia Design Studio",
    location: "Barcelona, Spain",
    yearsExperience: 12,
    rating: 4.9,
    reviewCount: 127,
    projectCount: 48,
    isVerified: true,
    estimatedBudget: 38000,
    locationKey: "barcelona",
    avatarSrc:
      "https://images.unsplash.com/photo-1494790108755-2616b612b786?auto=format&fit=crop&w=256&q=80",
    avatarFallback: "ID",
    portfolioSrcs: [
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9f?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=400&q=80",
    ],
    moreProjectsCount: 15,
    projectTypes: ["residential", "commercial"],
    styles: ["Modern", "Minimalist"],
    recommendedRank: 1,
    profileHref: "/designer/1",
  },
  {
    id: "coastline-studio",
    name: "Coastline Studio",
    location: "Barcelona, Spain",
    locationKey: "barcelona",
    yearsExperience: 7,
    rating: 4.6,
    reviewCount: 52,
    projectCount: 24,
    isVerified: true,
    estimatedBudget: 22000,
    avatarSrc:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=256&q=80",
    avatarFallback: "CS",
    portfolioSrcs: [
      "https://images.unsplash.com/photo-1600047509358-9dc75507daeb?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1600585154521-990dced4db0d?auto=format&fit=crop&w=400&q=80",
    ],
    moreProjectsCount: 6,
    projectTypes: ["residential", "hospitality"],
    styles: ["Boho", "Modern"],
    recommendedRank: 6,
    profileHref: "/designer/6",
  },
];
