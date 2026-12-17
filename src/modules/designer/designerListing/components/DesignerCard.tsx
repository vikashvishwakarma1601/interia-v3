"use client";

import * as React from "react";

import {
  ArrowRight,
  BookmarkSimple,
  Lightning,
  MapPin,
  SealCheck,
  Star,
} from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";
import type { DesignerCardData } from "@/mocks/designer-listing";
import { formatBudgetLabel } from "@/modules/designer/designerListing/lib/utils";

import { Icon } from "@/components/shared/icon/icon";

type DesignerCardProps = {
  designer: DesignerCardData;
  className?: string;
};

function formatProjectLabel(projectType: string) {
  if (!projectType) return "";
  return projectType.charAt(0).toUpperCase() + projectType.slice(1);
}

function DesignerCard({ designer, className }: DesignerCardProps) {
  const [isSaved, setIsSaved] = React.useState(false);
  const coverImageSrc = designer.portfolioSrcs[0];

  return (
    <article
      className={cn(
        "flex h-full flex-col gap-4 rounded-[20px] border border-border bg-card p-3.5 shadow-sm transition-shadow duration-300 hover:shadow-md",
        className,
      )}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px] bg-muted">
        <Image
          src={coverImageSrc}
          alt={designer.coverAlt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {designer.isPromoted && designer.promotionLabel ? (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 font-sans text-[11px] font-semibold tracking-[0.06em] text-amber-800 uppercase shadow-sm">
            <Icon icon={Lightning} size="xs" className="text-amber-800" />
            {designer.promotionLabel}
          </span>
        ) : null}
        <button
          type="button"
          aria-pressed={isSaved}
          aria-label={
            isSaved
              ? `Remove bookmark for ${designer.name}`
              : `Bookmark ${designer.name}`
          }
          onClick={() => setIsSaved((saved) => !saved)}
          className="absolute top-3 right-3 inline-flex size-9 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors duration-150 hover:bg-muted"
        >
          <Icon
            icon={BookmarkSimple}
            size="sm"
            weight={isSaved ? "fill" : "regular"}
            className={isSaved ? "text-primary" : "text-foreground"}
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-3 px-1.5">
        <header className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-sans text-lg leading-6 font-semibold tracking-[-0.006em] text-foreground">
              {designer.name}
            </h2>
            {designer.isVerified ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-sky-50 px-2.5 py-0.5 font-sans text-[11px] font-semibold tracking-[0.06em] text-sky-800 uppercase">
                <Icon
                  icon={SealCheck}
                  size="xs"
                  weight="fill"
                  className="text-sky-800"
                />
                Verified
              </span>
            ) : null}
          </div>
          <p className="inline-flex items-center gap-1 font-sans text-[13px] leading-[18px] text-muted-foreground">
            <Icon
              icon={MapPin}
              size="xs"
              className="text-muted-foreground"
            />
            {designer.location}
          </p>
        </header>

        <div className="flex flex-wrap gap-2">
          {designer.styles.map((style) => (
            <span
              key={style}
              className="rounded-full bg-muted px-3 py-1 font-sans text-[11px] font-semibold tracking-[0.06em] text-foreground uppercase"
            >
              {style}
            </span>
          ))}
        </div>

        <div className="mt-auto grid grid-cols-3 gap-2 border-t border-border pt-3 tabular-nums">
          <Stat label="Experience" value={`${designer.yearsExperience}+ Yrs`} />
          <div className="flex flex-col gap-0.5">
            <span className="font-sans text-[11px] font-semibold tracking-[0.06em] text-muted-foreground uppercase">
              Rating
            </span>
            <span className="inline-flex items-center gap-1 font-sans text-[15px] leading-5 font-semibold tracking-[0.01em] text-foreground">
              <Icon
                icon={Star}
                size="xs"
                weight="fill"
                className="text-primary"
              />
              {designer.rating.toFixed(1)}
            </span>
          </div>
          <Stat
            label="Starting"
            value={formatBudgetLabel(designer.estimatedBudget)}
          />
        </div>
      </div>

      <footer className="flex items-center justify-between border-t border-border px-1.5 pt-2">
        <span className="font-sans text-[13px] leading-[18px] text-muted-foreground">
          {formatProjectLabel(designer.projectTypes[0] ?? "")}
        </span>
        <Link
          href={designer.profileHref}
          className="inline-flex items-center gap-1.5 font-sans text-[13px] leading-[18px] font-semibold tracking-[0.03em] text-primary hover:underline"
        >
          View Profile
          <Icon icon={ArrowRight} size="sm" className="text-primary" />
        </Link>
      </footer>
    </article>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="font-sans text-[11px] font-semibold tracking-[0.06em] text-muted-foreground uppercase">
        {label}
      </span>
      <span className="font-sans text-[15px] leading-5 font-semibold tracking-[0.01em] text-foreground">
        {value}
      </span>
    </div>
  );
}

DesignerCard.displayName = "DesignerCard";

export { DesignerCard };
