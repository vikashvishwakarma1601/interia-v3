import type { DesignerServicePackageView } from "@/modules/designer/designerProfile/components/designer-service-packages-panel/DesignerServicePackagesPanel";

export interface DesignerProfileStatBlock {
  value: string;
  label: string;
  showStar?: boolean;
}

export interface DesignerProfilePortfolioItem {
  id: string;
  title: string;
  imageUrl: string;
  /** Uppercase category pill on the image (e.g. Eco-Living, Full House) */
  category: string;
  location: string;
  priceLabel: string;
  materials: string;
  style: string;
  /** One-line project meta, e.g. "Barcelona · 2,100 sq ft · 2025". */
  summary: string;
  imageAlt?: string;
  /** Cover first, then alternate shots shown in the project lightbox. */
  galleryUrls: string[];
}

export interface DesignerRatingBreakdownRow {
  stars: 5 | 4 | 3 | 2 | 1;
  percent: number;
}

export interface DesignerPerformanceMetricItem {
  label: string;
  value: string;
}

export interface DesignerReviewsSummaryBlock {
  averageRating: number;
  totalReviewCount: number;
  breakdown: DesignerRatingBreakdownRow[];
  performance: DesignerPerformanceMetricItem[];
}

export interface DesignerProfileReviewItem {
  id: string;
  reviewerName: string;
  reviewerInitials: string;
  reviewerAvatarUrl?: string;
  rating: number;
  dateLabel: string;
  projectName: string;
  comment: string;
  /** Optional project photos shown under the review (Figma detailed cards) */
  imageUrls?: string[];
}

export interface DesignerProfileViewModel {
  studioName: string;
  taglineLines: string[];
  avatarUrl: string;
  locationLabel: string;
  experienceLabel: string;
  focusLabel: string;
  isVerified: boolean;
  heroImageUrl: string;
  heroImageAlt: string;
  services: string[];
  portfolioDescription: string;
  reviewsAverageLabel: string;
  stats: DesignerProfileStatBlock[];
  aboutParagraphs: string[];
  skillTags: string[];
  portfolioItems: DesignerProfilePortfolioItem[];
  reviews: DesignerProfileReviewItem[];
  reviewsSummary: DesignerReviewsSummaryBlock;
  packages: DesignerServicePackageView[];
  serviceAreaCaptionLines: string[];
}
