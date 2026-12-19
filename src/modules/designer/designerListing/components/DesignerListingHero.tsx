"use client";

import * as React from "react";

import { ArrowRight, MagnifyingGlass, Sparkle } from "@/icons/phosphor";
import Image from "next/image";

import { cn } from "@/lib/utils";
import { FEATURED_STUDIOS } from "@/mocks/designer-listing";
import {
  DESIGNER_LISTING_META,
  DESIGNER_QUICK_FILTER_PILLS,
} from "@/modules/designer/designerListing/constants";

import { Icon } from "@/icons/Icon";
import { Button, Input } from "@/components/ui";
import Link from "next/link";

interface DesignerListingHeroProps {
  searchQuery: string;
  activeQuickFilter: string;
  onSearchQueryChange: (value: string) => void;
  onQuickFilterChange: (filterId: string) => void;
  onFeaturedStudioSelect: (studioName: string) => void;
  className?: string;
}

function DesignerListingHero({
  searchQuery,
  activeQuickFilter,
  onSearchQueryChange,
  onQuickFilterChange,
  onFeaturedStudioSelect,
  className,
}: DesignerListingHeroProps) {
  return (
    <section
      aria-labelledby="page-title"
      className={cn(
        "flex w-full min-w-0 max-w-full flex-col items-center gap-7 text-center",
        className,
      )}
    >
      <h1
        id="page-title"
        className="max-w-4xl text-balance font-display text-[2rem] leading-[2.375rem] font-normal tracking-[-0.015em] text-foreground md:text-[3.5rem] md:leading-[3.875rem] md:tracking-[-0.009em]"
      >
        Find Your Designer
      </h1>

      <div
        aria-label="Featured studios"
        className="flex w-full min-w-0 max-w-5xl flex-col items-center gap-4"
      >
        <div className="flex w-full flex-wrap items-center justify-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 font-sans text-[11px] font-semibold tracking-[0.06em] text-foreground uppercase">
            <Icon icon={Sparkle} size="xs" className="text-primary" />
            Featured Studios
          </span>
          <span className="font-sans text-[11px] font-semibold tracking-[0.06em] text-muted-foreground uppercase">
            Sponsored Spotlight
          </span>
        </div>

        <div className="grid w-full min-w-0 grid-cols-2 items-stretch gap-3.5 lg:grid-cols-4">
          {FEATURED_STUDIOS.map((studio) => (
            <Link
              key={studio.id}
              href={`/designer/${studio.id}`}
              className="group flex h-full min-w-0 flex-col rounded-[20px] border border-border bg-card p-2 text-left shadow-sm transition-[border-color,box-shadow] duration-150 hover:border-primary hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px] bg-muted">
                <Image
                  src={studio.imageSrc}
                  alt={studio.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 240px"
                />
                <span className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-full bg-primary px-2 py-0.5 font-sans text-[11px] font-semibold tracking-[0.06em] text-primary-foreground uppercase">
                  <Icon
                    icon={Sparkle}
                    size="xs"
                    className="text-primary-foreground"
                  />
                  Featured
                </span>
              </div>
              <span className="flex flex-1 flex-col justify-between gap-1 px-1.5 pt-2.5 pb-1">
                <span className="font-sans text-[15px] leading-5 font-semibold tracking-[0.01em] text-foreground">
                  {studio.shortName}
                </span>
                <span className="flex items-center justify-between gap-2 tabular-nums">
                  <span className="font-sans text-[13px] leading-[18px] text-muted-foreground">
                    {studio.city} · ★ {studio.rating.toFixed(1)}
                  </span>
                  <Icon
                    icon={ArrowRight}
                    size="sm"
                    className="text-muted-foreground transition-colors duration-150 group-hover:text-primary"
                  />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>

      <form
        role="search"
        className="w-full min-w-0 max-w-2xl"
        onSubmit={(event) => event.preventDefault()}
      >
        <Input
          type="search"
          value={searchQuery}
          onChange={(event) => onSearchQueryChange(event.target.value)}
          placeholder={DESIGNER_LISTING_META.searchPlaceholder}
          aria-label="Search by name, style, or location"
          leftElement={
            <Icon
              icon={MagnifyingGlass}
              size="md"
              className="text-muted-foreground"
            />
          }
          rightElement={
            <Button
              type="submit"
              variant="primary"
              size="sm"
              className="h-9 px-5 text-xs"
            >
              Search
            </Button>
          }
          className="h-14 rounded-full border-border bg-card pr-32 text-sm shadow-sm focus:border-primary"
        />
      </form>

      <div
        role="group"
        aria-label="Filter by design style"
        className="flex w-full min-w-0 max-w-full flex-wrap items-center justify-center gap-2.5"
      >
        {DESIGNER_QUICK_FILTER_PILLS.map((pill) => {
          const isActive = activeQuickFilter === pill.id;

          return (
            <Button
              key={pill.id}
              type="button"
              variant={isActive ? "primary" : "outline"}
              size="sm"
              aria-pressed={isActive}
              onClick={() => onQuickFilterChange(pill.id)}
              className={cn(
                "h-9 shrink-0 px-4 text-xs tracking-[0.05em]",
                !isActive &&
                  "border-border bg-card text-foreground hover:bg-muted",
              )}
            >
              {pill.label}
            </Button>
          );
        })}
      </div>
    </section>
  );
}

DesignerListingHero.displayName = "DesignerListingHero";

export { DesignerListingHero };
