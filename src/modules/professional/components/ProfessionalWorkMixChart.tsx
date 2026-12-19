import Link from "next/link";

import {
  PROFESSIONAL_DASHBOARD_DONUT_SEGMENTS,
  PROFESSIONAL_DASHBOARD_DONUT_TOTAL,
  PROFESSIONAL_DASHBOARD_PIPELINE,
} from "@/mocks/professional";
import { StudioCard } from "@/modules/professional/components/StudioCard";
import { StudioDonutChart } from "@/modules/professional/components/StudioDonutChart";
import { StudioSectionHeading } from "@/modules/professional/components/StudioSectionHeading";
import { PROFESSIONAL_SECTION_COPY } from "@/modules/professional/constants";

function ProfessionalWorkMixChart() {
  return (
    <StudioCard className="flex flex-col justify-between gap-5 p-5 md:p-6 lg:col-span-4">
      <StudioSectionHeading
        title={PROFESSIONAL_SECTION_COPY.workMixChart}
        action={
          <Link
            href="/professional/leads"
            className="font-sans text-xs leading-4 text-muted-foreground hover:text-foreground"
          >
            {PROFESSIONAL_SECTION_COPY.workMixAction}
          </Link>
        }
      />

      <div className="my-auto flex items-center justify-between gap-4">
        <StudioDonutChart
          total={PROFESSIONAL_DASHBOARD_DONUT_TOTAL}
          segments={PROFESSIONAL_DASHBOARD_DONUT_SEGMENTS}
        />

        <ul className="flex min-w-0 flex-1 flex-col gap-2.5">
          {PROFESSIONAL_DASHBOARD_PIPELINE.map((item) => (
            <li key={item.id} className="flex items-center gap-2">
              <span
                className={`size-2.5 shrink-0 rounded-full ${item.colorClass}`}
              />
              <span className="truncate font-sans text-xs leading-4 text-muted-foreground">
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </StudioCard>
  );
}

ProfessionalWorkMixChart.displayName = "ProfessionalWorkMixChart";

export { ProfessionalWorkMixChart };
