"use client";

import { cn } from "@/lib/utils";
import { StudioNotificationMenu } from "@/modules/professional/components/StudioNotificationMenu";
import { StudioSearchField } from "@/modules/professional/components/StudioSearchField";
import { PROFESSIONAL_HEADER_DEFAULTS } from "@/modules/professional/constants";
import { useProfessional } from "@/modules/professional/ProfessionalProvider";
import { getProfessionalGreeting } from "@/modules/professional/lib/formatProfessional";

interface ProfessionalHeaderProps {
  title?: string;
  subtitle?: string;
  searchLabel?: string;
  searchPlaceholder?: string;
}

function ProfessionalHeader({
  title,
  subtitle = PROFESSIONAL_HEADER_DEFAULTS.subtitle,
  searchLabel = PROFESSIONAL_HEADER_DEFAULTS.searchLabel,
  searchPlaceholder = PROFESSIONAL_HEADER_DEFAULTS.searchPlaceholder,
}: ProfessionalHeaderProps) {
  const { profile, searchQuery, setSearchQuery } = useProfessional();

  return (
    <header className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
      <div className="flex flex-col gap-0.5">
        <h1
          className={cn(
            "text-[24px] leading-[30px] font-semibold tracking-[-0.3px] text-foreground md:text-[28px] md:leading-[34px] md:tracking-[-0.4px]",
            title ? "font-sans" : "font-display",
          )}
        >
          {title ?? getProfessionalGreeting(profile)}
        </h1>
        <p className="font-sans text-sm leading-5 text-pretty text-muted-foreground">
          {subtitle}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <StudioSearchField
          id="studio-search-input"
          value={searchQuery}
          placeholder={searchPlaceholder}
          label={searchLabel}
          onChange={setSearchQuery}
        />
        <StudioNotificationMenu />
      </div>
    </header>
  );
}

ProfessionalHeader.displayName = "ProfessionalHeader";

export { ProfessionalHeader };
