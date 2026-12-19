import {
  PROFESSIONAL_ANALYTICS_FEE_BARS,
  PROFESSIONAL_ANALYTICS_FEE_RANGE,
} from "@/mocks/professional";
import { StudioCard } from "@/modules/professional/components/StudioCard";
import { StudioChartBar } from "@/modules/professional/components/StudioChartBar";
import { StudioSectionHeading } from "@/modules/professional/components/StudioSectionHeading";
import { PROFESSIONAL_SECTION_COPY } from "@/modules/professional/constants";

function ProfessionalFeeVelocityChart() {
  return (
    <StudioCard className="flex flex-col justify-between gap-5 p-5 md:p-6 lg:col-span-7">
      <StudioSectionHeading
        title={PROFESSIONAL_SECTION_COPY.feeVelocity}
        action={
          <span className="font-sans text-xs leading-4 text-muted-foreground tabular-nums">
            {PROFESSIONAL_ANALYTICS_FEE_RANGE}
          </span>
        }
      />

      <div className="grid h-44 grid-cols-6 items-end gap-3 pt-4">
        {PROFESSIONAL_ANALYTICS_FEE_BARS.map((bar) => (
          <StudioChartBar
            key={bar.month}
            day={bar.month}
            heightClass={bar.heightClass}
            emphasized={bar.emphasized}
            barMaxWidthClass="max-w-[48px]"
          />
        ))}
      </div>
    </StudioCard>
  );
}

ProfessionalFeeVelocityChart.displayName = "ProfessionalFeeVelocityChart";

export { ProfessionalFeeVelocityChart };
