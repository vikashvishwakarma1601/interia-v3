import {
  DESIGNER_PROFILE_DEFAULT_PACKAGES,
  DESIGNER_PROFILE_REVIEW_DISPLAY_NAMES,
  DESIGNER_PROFILE_SHOWCASE_PORTFOLIO,
  DESIGNER_PROFILE_SHOWCASE_REVIEWS,
  DESIGNER_PROFILE_SHOWCASE_SERVICES,
  DESIGNER_PROFILE_SHOWCASE_STYLES,
  DESIGNER_PROFILE_SHOWCASE_TAGLINE,
} from "@/mocks/designer-profile";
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
    const name0 =
      i < 3 ? DESIGNER_PROFILE_REVIEW_DISPLAY_NAMES[i]! : r.reviewerName;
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

  const tagline = isShowcase ? DESIGNER_PROFILE_SHOWCASE_TAGLINE : designer.bio;
  const styleTags = isShowcase
    ? [...DESIGNER_PROFILE_SHOWCASE_STYLES]
    : designer.specialties.slice(0, 3);
  const portfolioItems = isShowcase
    ? DESIGNER_PROFILE_SHOWCASE_PORTFOLIO
    : buildPortfolioItems().slice(0, 3);
  const reviews = isShowcase
    ? DESIGNER_PROFILE_SHOWCASE_REVIEWS
    : reviewsFromMock;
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
    services: isShowcase
      ? [...DESIGNER_PROFILE_SHOWCASE_SERVICES]
      : designer.services,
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
    packages: DESIGNER_PROFILE_DEFAULT_PACKAGES,
    serviceAreaCaptionLines: [`Serving ${designer.location}.`],
  };
}
