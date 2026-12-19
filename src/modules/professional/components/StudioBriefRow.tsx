import Image from "next/image";

import type { ProfessionalDashboardBrief } from "@/mocks/professional";

interface StudioBriefRowProps {
  brief: ProfessionalDashboardBrief;
}

function StudioBriefRow({ brief }: StudioBriefRowProps) {
  return (
    <div className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
      <div className="flex min-w-0 items-center gap-3">
        <div className="relative size-11 shrink-0 overflow-hidden rounded-full">
          <Image
            src={brief.imageSrc}
            alt={brief.title}
            fill
            className="object-cover"
            sizes="44px"
          />
        </div>
        <div className="flex min-w-0 flex-col">
          <span className="truncate font-sans text-[15px] leading-5 font-semibold text-foreground">
            {brief.title}
          </span>
          <span className="font-sans text-xs leading-4 text-muted-foreground tabular-nums">
            {brief.meta}
          </span>
        </div>
      </div>
      <span className="shrink-0 font-sans text-[15px] leading-5 font-semibold text-foreground tabular-nums">
        {brief.amount}
      </span>
    </div>
  );
}

StudioBriefRow.displayName = "StudioBriefRow";

export { StudioBriefRow };
