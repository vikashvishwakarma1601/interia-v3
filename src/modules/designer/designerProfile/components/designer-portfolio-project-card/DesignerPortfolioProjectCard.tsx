"use client";

import * as React from "react";

import { Cube, Palette } from "@phosphor-icons/react";
import Image from "next/image";

import { cn } from "@/lib/utils";
import type { DesignerProfilePortfolioItem } from "@/modules/designer/designerProfile/types";

import { Icon } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui";

interface DesignerPortfolioProjectCardProps {
  project: DesignerProfilePortfolioItem;
  className?: string;
}

function DesignerPortfolioProjectCard({
  project,
  className,
}: DesignerPortfolioProjectCardProps) {
  return (
    <article
      className={cn(
        "flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm",
        className,
      )}
    >
      <div className="relative isolate h-72 w-full shrink-0 overflow-hidden">
        <Image
          src={project.imageUrl}
          alt=""
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
        />
        <div className="absolute top-3 right-3 z-10 rounded-full border border-slate-200/80 bg-white/90 px-3 py-1 backdrop-blur-sm">
          <Typography
            variant="caption"
            color="primary"
            className="text-center font-semibold uppercase tracking-widest text-primary"
            as="span"
          >
            {project.category}
          </Typography>
        </div>
      </div>

      <div className="flex flex-col gap-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <Typography
              variant="subtitle1"
              color="default"
              className="font-semibold text-lg leading-7 text-slate-900"
              as="h3"
            >
              {project.title}
            </Typography>
            <Typography
              variant="bodySmall"
              color="muted"
              className="mt-0.5 text-slate-500"
              as="p"
            >
              {project.location}
            </Typography>
          </div>
          <Typography
            variant="bodyBold"
            color="primary"
            className="shrink-0 text-base leading-6 text-primary"
            as="span"
          >
            {project.priceLabel}
          </Typography>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex items-start gap-2">
            <Icon
              icon={Cube}
              size="sm"
              color="inherit"
              className="mt-0.5 shrink-0 text-slate-500"
            />
            <Typography
              variant="caption"
              color="muted"
              className="text-slate-600"
              as="p"
            >
              Materials: {project.materials}
            </Typography>
          </div>
          <div className="flex items-start gap-2">
            <Icon
              icon={Palette}
              size="sm"
              color="inherit"
              className="mt-0.5 shrink-0 text-slate-500"
            />
            <Typography
              variant="caption"
              color="muted"
              className="text-slate-600"
              as="p"
            >
              Style: {project.style}
            </Typography>
          </div>
        </div>
      </div>
    </article>
  );
}

DesignerPortfolioProjectCard.displayName = "DesignerPortfolioProjectCard";

export { DesignerPortfolioProjectCard };
