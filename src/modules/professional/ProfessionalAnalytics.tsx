"use client";

import { ProfessionalAnalyticsKpiStrip } from "@/modules/professional/components/ProfessionalAnalyticsKpiStrip";
import { ProfessionalConversionFunnel } from "@/modules/professional/components/ProfessionalConversionFunnel";
import { ProfessionalFeeVelocityChart } from "@/modules/professional/components/ProfessionalFeeVelocityChart";
import { ProfessionalHeader } from "@/modules/professional/components/ProfessionalHeader";
import { ProfessionalScopeTable } from "@/modules/professional/components/ProfessionalScopeTable";
import { PROFESSIONAL_PAGE_COPY } from "@/modules/professional/constants";

function ProfessionalAnalytics() {
  return (
    <>
      <ProfessionalHeader
        title={PROFESSIONAL_PAGE_COPY.analytics.title}
        subtitle={PROFESSIONAL_PAGE_COPY.analytics.subtitle}
        searchLabel={PROFESSIONAL_PAGE_COPY.analytics.searchLabel}
      />
      <main className="flex flex-1 flex-col gap-5">
        <ProfessionalAnalyticsKpiStrip />
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <ProfessionalFeeVelocityChart />
          <ProfessionalConversionFunnel />
        </section>
        <ProfessionalScopeTable />
      </main>
    </>
  );
}

ProfessionalAnalytics.displayName = "ProfessionalAnalytics";

export default ProfessionalAnalytics;
