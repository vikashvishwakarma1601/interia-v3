"use client";

import { cn } from "@/lib/utils";
import { StudioCard } from "@/modules/professional/components/StudioCard";
import { StudioPortfolioPhoto } from "@/modules/professional/components/StudioPortfolioPhoto";
import { StudioSectionHeading } from "@/modules/professional/components/StudioSectionHeading";
import { formatProfessionalPortfolioPreviewMeta } from "@/modules/professional/lib/formatProfessional";
import {
  PROFESSIONAL_PORTFOLIO_TAGS,
  PROFESSIONAL_SECTION_COPY,
} from "@/modules/professional/constants";
import { Button, Checkbox, Label } from "@/components/ui";

interface StudioPortfolioDiscoveryPanelProps {
  title: string;
  scopeLabel: string;
  budgetLabel: string;
  areaSqFt: string;
  coverSrc: string | null;
  tags: string[];
  featured: boolean;
  onToggleTag: (tag: string) => void;
  onFeaturedChange: (featured: boolean) => void;
}

function StudioPortfolioDiscoveryPanel({
  title,
  scopeLabel,
  budgetLabel,
  areaSqFt,
  coverSrc,
  tags,
  featured,
  onToggleTag,
  onFeaturedChange,
}: StudioPortfolioDiscoveryPanelProps) {
  return (
    <>
      <StudioCard as="section" className="flex flex-col gap-4 p-5">
        <StudioSectionHeading title={PROFESSIONAL_SECTION_COPY.discovery} />
        <div className="flex flex-wrap gap-2">
          {PROFESSIONAL_PORTFOLIO_TAGS.map((tag) => {
            const active = tags.includes(tag);
            return (
              <Button
                variant="plain"
                key={tag}
                type="button"
                aria-pressed={active}
                onClick={() => onToggleTag(tag)}
                className={cn(
                  "rounded-full px-3 py-1.5 font-sans text-xs leading-[14px] font-medium tracking-[0.2px]",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "bg-surface-container text-muted-foreground",
                )}
              >
                {tag}
              </Button>
            );
          })}
        </div>
        <Label className="flex cursor-pointer items-center justify-between gap-3 border-t border-outline-variant/70 pt-2">
          <span className="font-sans text-sm leading-5 text-foreground">
            {PROFESSIONAL_SECTION_COPY.featureOnProfile}
          </span>
          <Checkbox
            checked={featured}
            onCheckedChange={(checked) => onFeaturedChange(checked === true)}
            className="shrink-0"
          />
        </Label>
      </StudioCard>

      <StudioCard as="section" className="flex flex-col gap-3 p-5">
        <span className="font-sans text-xs leading-[14px] font-medium tracking-wider text-muted-foreground uppercase">
          {PROFESSIONAL_SECTION_COPY.preview}
        </span>
        <div className="overflow-hidden rounded-xl border border-outline-variant/60 bg-surface-container-low/50">
          <div className="relative h-36 w-full bg-surface-container">
            {coverSrc ? (
              <StudioPortfolioPhoto
                src={coverSrc}
                alt="Preview card"
                sizes="360px"
              />
            ) : null}
          </div>
          <div className="flex flex-col gap-1 p-3.5">
            <span
              id="preview-title"
              className="font-sans text-[15px] leading-5 font-semibold text-foreground"
            >
              {title.trim() || PROFESSIONAL_SECTION_COPY.untitledProject}
            </span>
            <span className="font-sans text-xs leading-4 text-muted-foreground tabular-nums">
              {formatProfessionalPortfolioPreviewMeta(
                scopeLabel,
                budgetLabel,
                areaSqFt,
              ) || PROFESSIONAL_SECTION_COPY.previewFallback}
            </span>
          </div>
        </div>
      </StudioCard>
    </>
  );
}

StudioPortfolioDiscoveryPanel.displayName = "StudioPortfolioDiscoveryPanel";

export { StudioPortfolioDiscoveryPanel };
