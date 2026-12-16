import {
  MOCK_DESIGNERS,
  MOCK_PROJECTS,
  MOCK_REVIEWS,
  RATING_BREAKDOWN,
} from "@/mocks/designers";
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

function buildPortfolioItems(): DesignerProfileViewModel["portfolioItems"] {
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

const FIGMA_ABOUT = [
  "Founded by lead designer Elena Vance, Interia has spent over a decade redefining modern interiors.",
  "We believe that a well-designed space is not just about aesthetics, but about the emotional resonance it creates for those who inhabit it.",
  "Our specialty lies in high-end residential renovations and boutique commercial spaces. We blend sustainable materials with cutting-edge technology to create environments that are as smart as they are beautiful.",
];

const FIGMA_TAGS = [
  "Mid-Century Modern",
  "Sustainable Design",
  "Space Planning",
  "Custom Furniture",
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

  const yearsExp = new Date().getFullYear() - designer.yearsFounded;

  const isShowcase =
    designerId === "1" || designer.studioName.includes("Interia");

  return {
    studioName: designer.studioName,
    taglineLines: isShowcase
      ? ["Transforming spaces through minimalist luxury &", "functional art."]
      : [designer.specialty],
    avatarUrl: designer.avatarUrl,
    locationLabel: isShowcase ? "New York, NY" : designer.location,
    experienceLabel: isShowcase ? "12 Years Exp." : `${yearsExp} Years Exp.`,
    focusLabel:
      designer.specialties.slice(0, 2).join(" & ") ||
      "Residential & Commercial",
    stats: [
      { value: `${designer.projectCount}+`, label: "Projects" },
      { value: designer.rating.toFixed(1), label: "Rating" },
      { value: "2h", label: "Response" },
      { value: "15", label: "Awards" },
    ],
    aboutParagraphs: isShowcase ? FIGMA_ABOUT : [designer.bio],
    skillTags: isShowcase ? FIGMA_TAGS : designer.specialties.slice(0, 4),
    portfolioItems: buildPortfolioItems(),
    reviews: reviewsFromMock,
    reviewsSummary: buildReviewsSummary(designer.rating, designer.reviewCount),
    packages: DEFAULT_PACKAGES,
    serviceAreaCaptionLines: [
      "Serving Manhattan, Brooklyn, and the Tri-State",
      "area.",
    ],
  };
}
