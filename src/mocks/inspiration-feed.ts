import type { InspirationFilterId } from "@/modules/inspirationFeed/components/inspiration-filter-pills/InspirationFilterPills";

export type InspirationStyle = "modern-minimalist" | "japandi" | "industrial";

export interface InspirationFeedItem {
  id: string;
  title: string;
  imageUrl: string;
  roomLabel: string;
  designerName: string;
  designerAvatarUrl: string;
  category:
    | "living-room"
    | "kitchen"
    | "bedroom"
    | "bathroom"
    | "open-plan"
    | "workplace"
    | "outdoor"
    | "dining";
  style?: InspirationStyle;
  href: string;
}

export const INSPIRATION_FILTER_PILLS: {
  id: InspirationFilterId;
  label: string;
  hasChevron?: boolean;
}[] = [
  { id: "all", label: "All Inspiration" },
  { id: "living-room", label: "Living Room" },
  { id: "kitchen", label: "Kitchen" },
  { id: "bedroom", label: "Bedroom" },
  { id: "modern-minimalist", label: "Modern Minimalist" },
  { id: "japandi", label: "Japandi" },
  { id: "industrial", label: "Industrial" },
];

export function matchesInspirationFilter(
  item: InspirationFeedItem,
  filter: InspirationFilterId,
): boolean {
  if (filter === "all") return true;
  if (filter === "living-room") return item.category === "living-room";
  if (filter === "kitchen") return item.category === "kitchen";
  if (filter === "bedroom") return item.category === "bedroom";
  if (filter === "modern-minimalist") return item.style === "modern-minimalist";
  if (filter === "japandi") return item.style === "japandi";
  if (filter === "industrial") return item.style === "industrial";
  return true;
}

export const INSPIRATION_FEED_ITEMS: InspirationFeedItem[] = [
  {
    id: "1",
    title: "Serene Sands Penthouse",
    roomLabel: "Living Room",
    imageUrl:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900&q=80",
    designerName: "Sarah Jenkins",
    designerAvatarUrl:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&q=80",
    category: "living-room",
    style: "modern-minimalist",
    href: "/inspiration/1",
  },
  {
    id: "2",
    title: "Emerald & Brass Galley",
    roomLabel: "Kitchen",
    imageUrl:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=900&q=80",
    designerName: "Studio Form",
    designerAvatarUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80",
    category: "kitchen",
    style: "industrial",
    href: "/inspiration/2",
  },
  {
    id: "3",
    title: "Japandi Retreat",
    roomLabel: "Bedroom",
    imageUrl:
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=900&q=80",
    designerName: "Elena Rossi",
    designerAvatarUrl:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&q=80",
    category: "bedroom",
    style: "japandi",
    href: "/inspiration/3",
  },
  {
    id: "4",
    title: "Coastal Minimal Dining",
    roomLabel: "Dining",
    imageUrl:
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=900&q=80",
    designerName: "Ocean Interiors",
    designerAvatarUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&q=80",
    category: "dining",
    style: "modern-minimalist",
    href: "/inspiration/4",
  },
  {
    id: "5",
    title: "Industrial Spa Suite",
    roomLabel: "Bathroom",
    imageUrl:
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=900&q=80",
    designerName: "Urban Draft",
    designerAvatarUrl:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&q=80",
    category: "bathroom",
    style: "industrial",
    href: "/inspiration/5",
  },
  {
    id: "6",
    title: "High-Contrast Warehouse",
    roomLabel: "Open Plan",
    imageUrl:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&q=80",
    designerName: "Vance Studios",
    designerAvatarUrl:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&q=80",
    category: "open-plan",
    style: "industrial",
    href: "/inspiration/6",
  },
  {
    id: "7",
    title: "Focus & Foliage Hub",
    roomLabel: "Workplace",
    imageUrl:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=80",
    designerName: "Ava Grant",
    designerAvatarUrl:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&q=80",
    category: "workplace",
    style: "modern-minimalist",
    href: "/inspiration/7",
  },
  {
    id: "8",
    title: "Canyon Sky Terrace",
    roomLabel: "Outdoor",
    imageUrl:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900&q=80",
    designerName: "West Collective",
    designerAvatarUrl:
      "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=120&q=80",
    category: "outdoor",
    style: "japandi",
    href: "/inspiration/8",
  },
];

export const FEATURED_EDITORIAL = {
  badge: "Featured Editorial",
  title: "The New Nordic: Evolution of Scandinavian Design in 2024",
  description:
    "Discover how natural materials and functional minimalism are shaping the next generation of modern homes.",
  imageUrl:
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600&q=80",
  href: "/inspiration/editorial/nordic-2024",
} as const;

export const FOLLOW_CTA_AVATARS = [
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&q=80",
] as const;

export const WORK_WITH_BEST_AVATARS = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=128&q=80",
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=128&q=80",
  "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=128&q=80",
  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=128&q=80",
] as const;

export const MARKETING_FOOTER_COPY = {
  brandDescription:
    "Curating the world's most beautiful spaces. Join our community of 2M+ design enthusiasts and professionals.",
  resourcesLinks: [
    { label: "Style Guide", href: "/resources/style-guide" },
    { label: "Design Trends 2024", href: "/resources/trends" },
    { label: "Find a Professional", href: "/designer" },
    { label: "Partner Program", href: "/partners" },
  ],
  companyLinks: [
    { label: "About Interia", href: "/about" },
    { label: "Press Room", href: "/press" },
    { label: "Contact Us", href: "/contact-support" },
    { label: "Privacy Policy", href: "/privacy-policy" },
  ],
  copyright: "© 2024 Interia Marketplace. All rights reserved.",
  legalLinks: [
    { label: "Terms of Service", href: "/terms-of-service" },
    { label: "Cookie Policy", href: "/cookies" },
  ],
} as const;
