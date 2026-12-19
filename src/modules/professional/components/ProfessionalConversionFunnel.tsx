import { PROFESSIONAL_ANALYTICS_FUNNEL } from "@/mocks/professional";
import { StudioCard } from "@/modules/professional/components/StudioCard";
import { StudioFunnelRow } from "@/modules/professional/components/StudioFunnelRow";
import { StudioSectionHeading } from "@/modules/professional/components/StudioSectionHeading";
import { PROFESSIONAL_SECTION_COPY } from "@/modules/professional/constants";

function ProfessionalConversionFunnel() {
  return (
    <StudioCard className="flex flex-col justify-between gap-4 p-5 md:p-6 lg:col-span-5">
      <StudioSectionHeading
        title={PROFESSIONAL_SECTION_COPY.conversionFunnel}
      />
      <div className="flex flex-col gap-4 tabular-nums">
        {PROFESSIONAL_ANALYTICS_FUNNEL.map((step) => (
          <StudioFunnelRow
            key={step.id}
            label={step.label}
            detail={step.detail}
            widthClass={step.widthClass}
            barClass={step.barClass}
          />
        ))}
      </div>
    </StudioCard>
  );
}

ProfessionalConversionFunnel.displayName = "ProfessionalConversionFunnel";

export { ProfessionalConversionFunnel };
