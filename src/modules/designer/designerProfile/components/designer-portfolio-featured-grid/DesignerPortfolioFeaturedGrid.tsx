"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { DesignerPortfolioLightbox } from "@/modules/designer/designerProfile/components/designer-portfolio-lightbox/DesignerPortfolioLightbox";
import { DesignerPortfolioProjectCard } from "@/modules/designer/designerProfile/components/designer-portfolio-project-card/DesignerPortfolioProjectCard";
import type { DesignerProfilePortfolioItem } from "@/modules/designer/designerProfile/types";

import { Typography } from "@/components/ui/typography/typography";

interface DesignerPortfolioFeaturedGridProps {
  items: DesignerProfilePortfolioItem[];
  title?: string;
  description?: string;
  countLabel?: string;
  className?: string;
}

function DesignerPortfolioFeaturedGrid({
  items,
  title = "Selected Work",
  description,
  countLabel,
  className,
}: DesignerPortfolioFeaturedGridProps) {
  const [activeProject, setActiveProject] =
    React.useState<DesignerProfilePortfolioItem | null>(null);

  return (
    <section
      aria-labelledby="portfolio-heading"
      className={cn(
        "flex flex-col gap-6 border-t border-border pt-4",
        className,
      )}
    >
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <Typography id="portfolio-heading" as="h2" variant="headline2">
            {title}
          </Typography>
          {description ? (
            <Typography as="p" variant="bodySmall" color="muted">
              {description}
            </Typography>
          ) : null}
        </div>
        {countLabel ? (
          <Typography variant="label" color="muted" className="tabular-nums">
            {countLabel}
          </Typography>
        ) : null}
      </div>
      <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
        {items.map((project) => (
          <DesignerPortfolioProjectCard
            key={project.id}
            project={project}
            onSelect={() => setActiveProject(project)}
          />
        ))}
      </div>
      <DesignerPortfolioLightbox
        project={activeProject}
        open={activeProject !== null}
        onOpenChange={(open) => {
          if (!open) setActiveProject(null);
        }}
      />
    </section>
  );
}

DesignerPortfolioFeaturedGrid.displayName = "DesignerPortfolioFeaturedGrid";

export { DesignerPortfolioFeaturedGrid };
