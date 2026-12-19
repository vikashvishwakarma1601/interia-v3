import { PROFESSIONAL_ANALYTICS_KPIS } from "@/mocks/professional";
import { StudioKpiCard } from "@/modules/professional/components/StudioKpiCard";
import { PROFESSIONAL_SECTION_COPY } from "@/modules/professional/constants";

function ProfessionalAnalyticsKpiStrip() {
  return (
    <section
      aria-label={PROFESSIONAL_SECTION_COPY.analyticsKpiAriaLabel}
      className="grid grid-cols-1 gap-4 tabular-nums md:grid-cols-3"
    >
      {PROFESSIONAL_ANALYTICS_KPIS.map((metric) => (
        <StudioKpiCard
          key={metric.id}
          label={metric.label}
          value={metric.value}
          trend={metric.trend}
          hint={metric.hint}
          icon={metric.icon}
          iconWrapClass={metric.iconWrapClass}
          trendIcon={metric.trendIcon}
          showMenu={false}
        />
      ))}
    </section>
  );
}

ProfessionalAnalyticsKpiStrip.displayName = "ProfessionalAnalyticsKpiStrip";

export { ProfessionalAnalyticsKpiStrip };
