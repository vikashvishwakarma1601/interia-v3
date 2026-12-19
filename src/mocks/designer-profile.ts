import { MOCK_PROJECTS } from "@/mocks/designers";
import type {
  DesignerProfilePortfolioItem,
  DesignerProfileReviewItem,
} from "@/modules/designer/designerProfile/types";
import type { DesignerServicePackageView } from "@/modules/designer/designerProfile/components/designer-service-packages-panel/DesignerServicePackagesPanel";

function unsplash(photoId: string): string {
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=1600&q=80`;
}

export const DESIGNER_PROFILE_GALLERY = {
  living: unsplash("photo-1618221195710-dd6b41faaea6"),
  dining: unsplash("photo-1616486338812-3dadae4b4ace"),
  coast: unsplash("photo-1600210492486-724fe5c67fb0"),
  wood: unsplash("photo-1631679706909-1844bbd07221"),
  lounge: unsplash("photo-1586023492125-27b2c045efd7"),
  house: unsplash("photo-1600585154340-be6161a56a0c"),
  livingRoom: unsplash("photo-1600607687939-ce8a6c25118c"),
  kitchen: unsplash("photo-1600566753190-17f0baa2a6c3"),
  loungeDetail: unsplash("photo-1600210491892-03d54c0aaf87"),
  studio: unsplash("photo-1497366216548-37526070297c"),
} as const;

export const DESIGNER_PROFILE_MAP_FALLBACK =
  "https://images.unsplash.com/photo-1524661135-423995f22d0f?w=800&q=80";

export const DESIGNER_PROFILE_SHOWCASE_TAGLINE =
  "Architectural residential interiors grounded in natural travertine, warm European oak, and quiet Mediterranean light.";

export const DESIGNER_PROFILE_SHOWCASE_STYLES = [
  "Modern",
  "Minimalist",
  "Residential",
] as const;

export const DESIGNER_PROFILE_SHOWCASE_SERVICES = [
  "Full-home interior architecture & spatial planning",
  "Custom millwork, stone, and artisan sourcing",
  "3D lighting & material visualization",
  "End-to-end contractor coordination & styling",
] as const;

export const DESIGNER_PROFILE_SHOWCASE_PORTFOLIO: DesignerProfilePortfolioItem[] =
  [
    {
      id: "eixample",
      title: "Eixample Penthouse",
      imageUrl: MOCK_PROJECTS[2]?.imageUrl ?? "",
      imageAlt: "Eixample Penthouse sunlit dining room",
      category: "Residential",
      location: "Barcelona",
      priceLabel: "",
      materials: "",
      style: "Modern",
      summary: "Barcelona · 2,100 sq ft · 2025",
      galleryUrls: [
        DESIGNER_PROFILE_GALLERY.coast,
        DESIGNER_PROFILE_GALLERY.kitchen,
        DESIGNER_PROFILE_GALLERY.livingRoom,
        DESIGNER_PROFILE_GALLERY.dining,
        DESIGNER_PROFILE_GALLERY.lounge,
      ],
    },
    {
      id: "sarria",
      title: "Sarrià Residence",
      imageUrl: MOCK_PROJECTS[0]?.imageUrl ?? "",
      imageAlt: "Sarrià Residence limestone kitchen",
      category: "Residential",
      location: "Barcelona",
      priceLabel: "",
      materials: "",
      style: "Minimalist",
      summary: "Barcelona · 1,650 sq ft · 2025",
      galleryUrls: [
        DESIGNER_PROFILE_GALLERY.living,
        DESIGNER_PROFILE_GALLERY.wood,
        DESIGNER_PROFILE_GALLERY.house,
        DESIGNER_PROFILE_GALLERY.loungeDetail,
        DESIGNER_PROFILE_GALLERY.kitchen,
      ],
    },
    {
      id: "gracia",
      title: "Gràcia Townhouse",
      imageUrl: MOCK_PROJECTS[1]?.imageUrl ?? "",
      imageAlt: "Gràcia Townhouse primary suite",
      category: "Residential",
      location: "Barcelona",
      priceLabel: "",
      materials: "",
      style: "Residential",
      summary: "Barcelona · 1,400 sq ft · 2024",
      galleryUrls: [
        DESIGNER_PROFILE_GALLERY.dining,
        DESIGNER_PROFILE_GALLERY.studio,
        DESIGNER_PROFILE_GALLERY.livingRoom,
        DESIGNER_PROFILE_GALLERY.lounge,
        DESIGNER_PROFILE_GALLERY.house,
      ],
    },
  ];

export const DESIGNER_PROFILE_SHOWCASE_REVIEWS: DesignerProfileReviewItem[] = [
  {
    id: "clara",
    reviewerName: "Clara M.",
    reviewerInitials: "CM",
    rating: 5,
    dateLabel: "",
    projectName: "Full Apartment",
    comment:
      "They transformed our Eixample apartment into a calm, sunlit home while staying transparent on every budget milestone.",
  },
  {
    id: "daniel",
    reviewerName: "Daniel R.",
    reviewerInitials: "DR",
    rating: 4.9,
    dateLabel: "",
    projectName: "Kitchen & Living",
    comment:
      "Exceptional attention to natural stone and oak joinery. The timeline was respected down to the final styling week.",
  },
];

export const DESIGNER_PROFILE_DEFAULT_PACKAGES: DesignerServicePackageView[] = [
  {
    id: "virtual",
    title: "Virtual Consultation",
    priceLabel: "$199",
    descriptionLines: ["1-hour video call, mood board, and", "shopping list."],
    ctaLabel: "Select",
    variant: "default",
  },
  {
    id: "pro",
    title: "Full Room Redesign",
    priceLabel: "$899",
    descriptionLines: [
      "Full 3D rendering, site visits, and project",
      "management.",
    ],
    ctaLabel: "Select",
    variant: "featured",
    badge: "Most Popular",
  },
  {
    id: "whole",
    title: "The Whole Home",
    priceLabel: "Custom",
    descriptionLines: ["Complete renovation management from A", "to Z."],
    ctaLabel: "Inquire",
    variant: "inquire",
  },
];

export const DESIGNER_PROFILE_REVIEW_DISPLAY_NAMES = [
  "Sarah Jenkins",
  "David Miller",
  "Michael Ross",
] as const;
