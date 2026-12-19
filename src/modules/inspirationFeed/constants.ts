import type { InspirationFilterId } from "@/modules/inspirationFeed/components/inspiration-filter-pills/InspirationFilterPills";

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
