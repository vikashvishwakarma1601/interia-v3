"use client";

import * as React from "react";

import { ArrowsOut } from "@/icons/phosphor";
import Image from "next/image";

import { cn } from "@/lib/utils";
import type { DesignerProfilePortfolioItem } from "@/modules/designer/designerProfile/types";

import { Icon } from "@/icons/Icon";
import { Card, CardContent } from "@/components/ui/card";
import { Typography } from "@/components/ui/typography/typography";
import { Button } from "@/components/ui";

interface DesignerPortfolioProjectCardProps {
  project: DesignerProfilePortfolioItem;
  onSelect?: () => void;
  className?: string;
}

function DesignerPortfolioProjectCard({
  project,
  onSelect,
  className,
}: DesignerPortfolioProjectCardProps) {
  const card = (
    <Card
      className={cn(
        "h-full gap-3.5 p-3.5 shadow-sm transition-shadow duration-300",
        onSelect && "group-hover:shadow-md",
        className,
      )}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-muted">
        <Image
          src={project.imageUrl}
          alt={project.imageAlt ?? project.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        {onSelect ? (
          <span className="absolute right-2.5 bottom-2.5 inline-flex size-8 items-center justify-center rounded-md bg-card/90 text-foreground shadow-sm">
            <Icon icon={ArrowsOut} size="sm" color="inherit" />
          </span>
        ) : null}
      </div>
      <CardContent className="flex flex-col gap-1 px-1">
        <Typography as="h3" variant="headline4">
          {project.title}
        </Typography>
        <Typography
          as="p"
          variant="bodySmall"
          color="muted"
          className="tabular-nums"
        >
          {project.summary}
        </Typography>
      </CardContent>
    </Card>
  );

  if (!onSelect) return card;

  return (
    <Button
      variant="plain"
      type="button"
      onClick={onSelect}
      aria-label={`Open ${project.title} gallery`}
      className="group w-full cursor-pointer appearance-none bg-transparent p-0 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      {card}
    </Button>
  );
}

DesignerPortfolioProjectCard.displayName = "DesignerPortfolioProjectCard";

export { DesignerPortfolioProjectCard };
