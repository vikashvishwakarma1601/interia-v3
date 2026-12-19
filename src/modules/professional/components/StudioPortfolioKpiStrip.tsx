import { StudioPortfolioKpiCard } from "@/modules/professional/components/StudioPortfolioKpiCard";
import {
  PROFESSIONAL_PORTFOLIO_KPI_COPY,
  PROFESSIONAL_SECTION_COPY,
} from "@/modules/professional/constants";

interface StudioPortfolioKpiStripProps {
  publishedCount: number;
  draftCount: number;
  totalMatches: number;
}

function StudioPortfolioKpiStrip({
  publishedCount,
  draftCount,
  totalMatches,
}: StudioPortfolioKpiStripProps) {
  return (
    <section
      aria-label={PROFESSIONAL_SECTION_COPY.portfolioSummaryAriaLabel}
      className="grid grid-cols-1 gap-4 tabular-nums md:grid-cols-3"
    >
      <StudioPortfolioKpiCard
        label={PROFESSIONAL_PORTFOLIO_KPI_COPY.published.label}
        value={String(publishedCount)}
        badge={PROFESSIONAL_PORTFOLIO_KPI_COPY.published.badge}
        badgeClass={PROFESSIONAL_PORTFOLIO_KPI_COPY.published.badgeClass}
      />
      <StudioPortfolioKpiCard
        label={PROFESSIONAL_PORTFOLIO_KPI_COPY.drafts.label}
        value={String(draftCount)}
        badge={PROFESSIONAL_PORTFOLIO_KPI_COPY.drafts.badge}
        badgeClass={PROFESSIONAL_PORTFOLIO_KPI_COPY.drafts.badgeClass}
      />
      <StudioPortfolioKpiCard
        label={PROFESSIONAL_PORTFOLIO_KPI_COPY.matches.label}
        value={String(totalMatches)}
        badge={PROFESSIONAL_PORTFOLIO_KPI_COPY.matches.badge}
        badgeClass={PROFESSIONAL_PORTFOLIO_KPI_COPY.matches.badgeClass}
      />
    </section>
  );
}

StudioPortfolioKpiStrip.displayName = "StudioPortfolioKpiStrip";

export { StudioPortfolioKpiStrip };
