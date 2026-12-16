"use client";

import * as React from "react";

import Link from "next/link";

import { cn } from "@/lib/utils";
import { DesignerPortfolioProjectCard } from "@/modules/designer/designerProfile/components/designer-portfolio-project-card/DesignerPortfolioProjectCard";
import type { DesignerProfilePortfolioItem } from "@/modules/designer/designerProfile/types";

import { Typography } from "@/components/ui";

interface DesignerPortfolioFeaturedGridProps {
  items: DesignerProfilePortfolioItem[];
  viewAllHref?: string;
  className?: string;
}

function DesignerPortfolioFeaturedGrid({
  items,
  viewAllHref = "#",
  className,
}: DesignerPortfolioFeaturedGridProps) {
  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <div className="flex items-center justify-between gap-4">
        <Typography
          variant="headline2"
          color="default"
          className="text-2xl font-bold leading-8 text-slate-900"
          as="h2"
        >
          Featured Portfolio
        </Typography>
        <Link
          href={viewAllHref}
          className="text-base font-bold text-primary transition-colors hover:text-primary/80"
        >
          View All
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-2">
        {items.map((project) => (
          <DesignerPortfolioProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}

DesignerPortfolioFeaturedGrid.displayName = "DesignerPortfolioFeaturedGrid";

export { DesignerPortfolioFeaturedGrid };
