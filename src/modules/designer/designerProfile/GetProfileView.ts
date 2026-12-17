import {
  MOCK_DESIGNERS,
  MOCK_PROJECTS,
  MOCK_REVIEWS,
  RATING_BREAKDOWN,
} from "@/mocks/designers";
import { formatBudgetLabel } from "@/modules/designer/designerListing/lib/utils";
import type {
  DesignerProfileViewModel,
  DesignerRatingBreakdownRow,
  DesignerReviewsSummaryBlock,
} from "@/modules/designer/designerProfile/types";

function formatPortfolioCategory(category: string): string {
  if (category === "ECO-LIVING") return "Eco-Living";
  if (category === "FULL HOUSE") return "Full House";
  return category;
}

function buildGallery(cover: string, extras: string[]): string[] {
  const seen = new Set<string>();
  const urls: string[] = [];

  for (const url of [cover, ...extras]) {
    if (!url || seen.has(url)) continue;
    seen.add(url);
    urls.push(url);
    if (urls.length === 5) break;
  }

  return urls;
}

function unsplash(photoId: string): string {
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=1600&q=80`;
}

const GALLERY = {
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

function buildPortfolioItems(): DesignerProfileViewModel["portfolioItems"] {
  const pool = MOCK_PROJECTS.flatMap((project) => [
    project.imageUrl,
    ...project.images,
  ]);
  const projects = MOCK_PROJECTS.slice(0, 6);

  return projects.map((p) => ({
    id: p.id,
    title: p.title,
    imageUrl: p.imageUrl,
    category: formatPortfolioCategory(p.category),
    location: p.location,
    priceLabel: p.price,
    materials: p.materials,
    style: p.style,
    summary: `${p.location} · ${p.year}`,
    galleryUrls: buildGallery(p.imageUrl, [...p.images, ...pool]),
  }));
}

function buildReviewsSummary(
  designerRating: number,
  reviewCount: number,
): DesignerReviewsSummaryBlock {
  const total = RATING_BREAKDOWN.reduce((sum, row) => sum + row.count, 0);
  const breakdown: DesignerRatingBreakdownRow[] = [...RATING_BREAKDOWN]
    .sort((a, b) => b.stars - a.stars)
    .map((row) => ({
      stars: row.stars as DesignerRatingBreakdownRow["stars"],
      percent: total > 0 ? Math.round((row.count / total) * 100) : 0,
    }));

  const budgetScore = Math.min(5, Math.max(1, designerRating - 0.1));

  return {
    averageRating: designerRating,
    totalReviewCount: reviewCount,
    breakdown,
    performance: [
      { label: "Communication", value: "5.0" },
      { label: "Design Quality", value: designerRating.toFixed(1) },
      { label: "Budget Adherence", value: budgetScore.toFixed(1) },
    ],
  };
}

const SHOWCASE_TAGLINE =
  "Architectural residential interiors grounded in natural travertine, warm European oak, and quiet Mediterranean light.";

const SHOWCASE_STYLES = ["Modern", "Minimalist", "Residential"];

const SHOWCASE_SERVICES = [
  "Full-home interior architecture & spatial planning",
  "Custom millwork, stone, and artisan sourcing",
  "3D lighting & material visualization",
  "End-to-end contractor coordination & styling",
];

const SHOWCASE_PORTFOLIO: DesignerProfileViewModel["portfolioItems"] = [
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
      GALLERY.coast,
      GALLERY.kitchen,
      GALLERY.livingRoom,
      GALLERY.dining,
      GALLERY.lounge,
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
      GALLERY.living,
      GALLERY.wood,
      GALLERY.house,
      GALLERY.loungeDetail,
      GALLERY.kitchen,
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
      GALLERY.dining,
      GALLERY.studio,
      GALLERY.livingRoom,
      GALLERY.lounge,
      GALLERY.house,
    ],
  },
];

const SHOWCASE_REVIEWS: DesignerProfileViewModel["reviews"] = [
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

const DEFAULT_PACKAGES: DesignerProfileViewModel["packages"] = [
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

export function getDesignerProfileView(
  designerId: string,
): DesignerProfileViewModel | null {
  const designer =
    MOCK_DESIGNERS.find((d) => d.id === designerId) ?? MOCK_DESIGNERS[0];
  if (!designer) return null;

  const images =
    designer.projectImages.length >= 6
      ? designer.projectImages
      : [
          ...designer.projectImages,
          ...designer.projectImages,
          ...designer.projectImages,
        ].slice(0, 6);

  const reviewsFromMock = MOCK_REVIEWS.slice(0, 4).map((r, i) => {
    const initials = (name: string) =>
      name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
    const displayNames = [
      "Sarah Jenkins",
      "David Miller",
      "Michael Ross",
    ] as const;
    const name0 = i < 3 ? displayNames[i]! : r.reviewerName;
    const imageUrls =
      i === 0 ? images.slice(0, 3) : i === 1 ? images.slice(2, 4) : undefined;
    return {
      id: r.id,
      reviewerName: name0,
      reviewerInitials:
        i === 0
          ? "SJ"
          : i === 1
            ? "DM"
            : i === 2
              ? "MR"
              : initials(r.reviewerName),
      reviewerAvatarUrl: i === 2 ? undefined : r.reviewerAvatar,
      rating: r.rating,
      dateLabel: i === 0 ? "2 months ago" : r.date,
      projectName:
        i === 0
          ? "Modern Penthouse Project"
          : i === 1
            ? "Tech Office Redesign"
            : i === 2
              ? "Loft Apartment"
              : r.projectName,
      comment:
        i === 0
          ? "Interia completely transformed our living space. Their attention to detail and ability to work within our budget while maintaining high design standards was impressive. The communication was seamless throughout the entire 6-month renovation process."
          : i === 1
            ? "Great vision and execution. They handled the corporate requirements perfectly while adding a creative flair that our team loves. Very professional approach to budget tracking."
            : i === 2
              ? "Absolutely stunning work on the industrial loft. They managed to make a cold space feel warm and inviting. 10/10 would recommend."
              : r.comment,
      imageUrls,
    };
  });

  const yearsExp = Math.max(
    1,
    new Date().getFullYear() - designer.yearsFounded,
  );

  const isShowcase =
    designerId === "1" || designer.studioName.includes("Interia");

  const tagline = isShowcase ? SHOWCASE_TAGLINE : designer.bio;
  const styleTags = isShowcase
    ? SHOWCASE_STYLES
    : designer.specialties.slice(0, 3);
  const portfolioItems = isShowcase
    ? SHOWCASE_PORTFOLIO
    : buildPortfolioItems().slice(0, 3);
  const reviews = isShowcase ? SHOWCASE_REVIEWS : reviewsFromMock;
  const city = designer.location.split(",")[0] ?? designer.location;

  return {
    studioName: designer.studioName,
    taglineLines: [tagline],
    avatarUrl: designer.avatarUrl,
    locationLabel: designer.location,
    experienceLabel: isShowcase ? "12+ Yrs" : `${yearsExp}+ Yrs`,
    focusLabel: styleTags.join(" & ") || "Residential",
    isVerified: designer.isVerified,
    heroImageUrl: designer.coverImageUrl,
    heroImageAlt: isShowcase
      ? "Interia Design Studio signature living room in Barcelona"
      : `${designer.studioName} signature project`,
    services: isShowcase ? SHOWCASE_SERVICES : designer.services,
    portfolioDescription: isShowcase
      ? "Recent residential commissions completed across Barcelona."
      : `Recent commissions completed in ${city}.`,
    reviewsAverageLabel: isShowcase
      ? "4.9 Average (48)"
      : `${designer.rating.toFixed(1)} Average (${designer.reviewCount})`,
    stats: [
      {
        value: isShowcase ? "12+ Yrs" : `${yearsExp}+ Yrs`,
        label: "Experience",
      },
      { value: designer.rating.toFixed(1), label: "Rating", showStar: true },
      {
        value: isShowcase ? formatBudgetLabel(38000) : "Custom",
        label: "Starting",
      },
      { value: isShowcase ? "8–12 Wks" : "6–10 Wks", label: "Timeline" },
    ],
    aboutParagraphs: [tagline],
    skillTags: styleTags,
    portfolioItems,
    reviews,
    reviewsSummary: buildReviewsSummary(
      designer.rating,
      isShowcase ? 48 : designer.reviewCount,
    ),
    packages: DEFAULT_PACKAGES,
    serviceAreaCaptionLines: [`Serving ${designer.location}.`],
  };
}
