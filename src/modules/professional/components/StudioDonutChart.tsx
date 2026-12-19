import type { ProfessionalDashboardDonutSegment } from "@/mocks/professional";

interface StudioDonutChartProps {
  total: string;
  segments: ProfessionalDashboardDonutSegment[];
}

function StudioDonutChart({ total, segments }: StudioDonutChartProps) {
  return (
    <div className="relative flex size-36 shrink-0 items-center justify-center">
      <svg
        viewBox="0 0 120 120"
        className="size-full -rotate-90"
        aria-hidden="true"
      >
        <circle
          cx="60"
          cy="60"
          r="46"
          fill="none"
          stroke="var(--donut-track)"
          strokeWidth="18"
        />
        {segments.map((segment) => (
          <circle
            key={segment.id}
            cx="60"
            cy="60"
            r="46"
            fill="none"
            stroke={segment.stroke}
            strokeWidth="18"
            strokeDasharray={segment.dasharray}
            strokeDashoffset={segment.dashoffset}
          />
        ))}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center tabular-nums">
        <span className="font-sans text-[17px] leading-[22px] font-semibold tracking-[-0.1px] text-foreground">
          {total}
        </span>
      </div>
    </div>
  );
}

StudioDonutChart.displayName = "StudioDonutChart";

export { StudioDonutChart };
