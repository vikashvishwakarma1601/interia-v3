"use client";

import { PROFESSIONAL_DASHBOARD_KPIS } from "@/mocks/professional";
import { StudioKpiCard } from "@/modules/professional/components/StudioKpiCard";
import { PROFESSIONAL_SECTION_COPY } from "@/modules/professional/constants";

interface ProfessionalKpiStripProps {
  proposalsSent: number;
}

function ProfessionalKpiStrip({ proposalsSent }: ProfessionalKpiStripProps) {
  return (
    <section
      aria-label={PROFESSIONAL_SECTION_COPY.kpiStripAriaLabel}
      className="grid grid-cols-1 gap-4 tabular-nums md:grid-cols-3"
    >
      {PROFESSIONAL_DASHBOARD_KPIS.map((metric) => (
        <StudioKpiCard
          key={metric.id}
          label={metric.label}
          value={
            metric.id === "proposals-sent"
              ? String(proposalsSent)
              : metric.value
          }
          trend={metric.trend}
          hint={metric.hint}
          icon={metric.icon}
          iconWrapClass={metric.iconWrapClass}
        />
      ))}
    </section>
  );
}

ProfessionalKpiStrip.displayName = "ProfessionalKpiStrip";

export { ProfessionalKpiStrip };
