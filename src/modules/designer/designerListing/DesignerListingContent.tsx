"use client";

import * as React from "react";

import { MagnifyingGlass } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";
import type { DesignerCardData } from "@/mocks/designer-listing";
import { DesignerCard } from "@/modules/designer/designerListing/components/DesignerCard";

import { Icon } from "@/components/shared/icon/icon";
import { Button, Typography } from "@/components/ui";

type DesignerListingContentProps = {
  designers: DesignerCardData[];
  onResetFilters: () => void;
  className?: string;
};

function DesignerListingContent({
  designers,
  onResetFilters,
  className,
}: DesignerListingContentProps) {
  if (designers.length === 0) {
    return (
      <section aria-label="Designer directory results" className={className}>
        <div className="flex flex-col items-center gap-3 py-16 text-center">
          <Icon
            icon={MagnifyingGlass}
            size="xl"
            className="text-muted-foreground"
          />
          <Typography
            as="h2"
            variant="headline3"
            className="text-foreground"
          >
            No studios match your current filters
          </Typography>
          <Typography
            as="p"
            variant="body"
            className="text-sm text-muted-foreground"
          >
            Try clearing your search or widening the budget range.
          </Typography>
          <Button
            type="button"
            variant="primary"
            onClick={onResetFilters}
            className="mt-2 h-auto rounded-full px-5 py-2 text-xs"
          >
            Reset All Filters
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="Designer directory results"
      className={cn(className)}
    >
      <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
        {designers.map((designer) => (
          <DesignerCard key={designer.id} designer={designer} />
        ))}
      </div>
    </section>
  );
}

DesignerListingContent.displayName = "DesignerListingContent";

export { DesignerListingContent };
