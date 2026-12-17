import { ArrowRight } from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

import { Icon } from "@/components/shared/icon/icon";
import { StarRating } from "@/components/shared/star-rating/StarRating";
import { Typography } from "@/components/ui";

interface DesignerPreview {
  id: string;
  name: string;
  title: string;
  rating: number;
  reviewCount: number;
  avatarUrl: string;
  /** Profile or portfolio URL */
  portfolioHref?: string;
}

interface BudgetDesignerPreviewGridProps {
  heading: string;
  designers: DesignerPreview[];
  className?: string;
}

function BudgetDesignerPreviewGrid({
  heading,
  designers,
  className,
}: BudgetDesignerPreviewGridProps) {
  return (
    <section className={cn("border-t border-primary/10 pt-12", className)}>
      <Typography
        variant="headline2"
        color="default"
        className="mb-8 text-center font-bold text-foreground"
        as="h2"
      >
        {heading}
      </Typography>
      <div className="grid gap-8 md:grid-cols-2">
        {designers.map((d) => (
          <article
            key={d.id}
            className="flex gap-4 rounded-xl border border-primary/10 bg-card p-4 shadow-sm"
          >
            <div className="relative size-16 shrink-0 overflow-hidden rounded-full border-2 border-primary/20">
              <Image
                src={d.avatarUrl}
                alt=""
                fill
                className="object-cover"
                sizes="64px"
              />
            </div>
            <div className="min-w-0 flex-1">
              <Typography
                variant="headline4"
                color="default"
                className="text-foreground"
                as="h3"
              >
                {d.name}
              </Typography>
              <Typography
                variant="bodySmall"
                color="muted"
                className="text-muted-foreground"
                as="p"
              >
                {d.title}
              </Typography>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <StarRating rating={d.rating} size="sm" />
                <Typography
                  variant="caption"
                  color="muted"
                  className="font-bold text-muted-foreground"
                  as="span"
                >
                  {d.rating.toFixed(1)} ({d.reviewCount} reviews)
                </Typography>
              </div>
              {d.portfolioHref ? (
                <Link
                  href={d.portfolioHref}
                  className="mt-3 inline-flex items-center gap-1 font-bold text-primary"
                >
                  <Typography variant="bodySmallBold" color="primary" as="span">
                    View Portfolio
                  </Typography>
                  <Icon icon={ArrowRight} size="xs" color="primary" />
                </Link>
              ) : (
                <div className="mt-3 inline-flex items-center gap-1 font-bold text-primary">
                  <Typography variant="bodySmallBold" color="primary" as="span">
                    View Portfolio
                  </Typography>
                  <Icon icon={ArrowRight} size="xs" color="primary" />
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

BudgetDesignerPreviewGrid.displayName = "BudgetDesignerPreviewGrid";

export { BudgetDesignerPreviewGrid };
export type { DesignerPreview };
