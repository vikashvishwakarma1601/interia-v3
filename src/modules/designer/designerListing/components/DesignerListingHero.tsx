"use client";

import * as React from "react";

import { FunnelSimple, MagnifyingGlass } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";
import {
  DESIGNER_LISTING_META,
  DESIGNER_QUICK_FILTER_PILLS,
} from "@/mocks/designer-listing";

import { Icon } from "@/components/shared/icon/icon";
import { Button, Typography } from "@/components/ui";

interface DesignerListingHeroProps {
  searchQuery: string;
  activeQuickFilter: string;
  onSearchQueryChange: (value: string) => void;
  onQuickFilterChange: (filterId: string) => void;
  onOpenMoreFilters: () => void;
  className?: string;
}

function DesignerListingHero({
  searchQuery,
  activeQuickFilter,
  onSearchQueryChange,
  onQuickFilterChange,
  onOpenMoreFilters,
  className,
}: DesignerListingHeroProps) {
  return (
    <section
      className={cn(
        "flex flex-col items-center rounded-xl gap-8 px-4 pb-4 pt-8 mb-12 text-center bg-canvas",
        className,
      )}
    >
      <Typography
        as="h1"
        variant="display"
        className="max-w-4xl font-extralight tracking-tight text-cta-dark md:text-6xl md:leading-none"
      >
        Find Your Designer
      </Typography>

      <div className="relative z-10 flex w-full max-w-2xl items-center gap-3 rounded-2xl bg-white/80 p-2 shadow-xl backdrop-blur-md">
        <Icon
          icon={MagnifyingGlass}
          size="md"
          className="ml-2 shrink-0 text-contact-body"
        />
        <input
          value={searchQuery}
          onChange={(event) => onSearchQueryChange(event.target.value)}
          placeholder={DESIGNER_LISTING_META.searchPlaceholder}
          aria-label="Search designers"
          className="min-w-0 flex-1 border-0 bg-transparent py-3 text-lg text-cta-dark outline-none placeholder:text-contact-body/60"
        />
        <Button
          type="button"
          variant="primary"
          className="h-11 shrink-0 rounded-xl px-8 text-sm font-bold uppercase tracking-wide"
        >
          Search
        </Button>
      </div>

      <div className="flex w-full max-w-4xl flex-wrap items-center justify-center gap-3 overflow-x-auto px-4 py-2">
        {DESIGNER_QUICK_FILTER_PILLS.map((pill) => {
          const isActive = activeQuickFilter === pill.id;

          return (
            <button
              key={pill.id}
              type="button"
              onClick={() => onQuickFilterChange(pill.id)}
              className={cn(
                "rounded-full px-5 py-2 text-xs font-bold uppercase tracking-widest whitespace-nowrap transition-colors",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "bg-white text-cta-dark shadow-sm hover:shadow-md",
              )}
            >
              {pill.label}
            </button>
          );
        })}

        <button
          type="button"
          onClick={onOpenMoreFilters}
          className="inline-flex items-center gap-1 rounded-full bg-white px-5 py-2 text-xs font-bold uppercase tracking-widest whitespace-nowrap text-cta-dark shadow-sm transition-all hover:shadow-md lg:hidden"
        >
          <Icon icon={FunnelSimple} size="sm" className="text-primary" />
          More Filters
        </button>
      </div>
    </section>
  );
}

DesignerListingHero.displayName = "DesignerListingHero";

export { DesignerListingHero };
