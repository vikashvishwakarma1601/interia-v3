"use client";

import * as React from "react";

import { BookmarkSimple, SealCheck, Star } from "@phosphor-icons/react";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";
import type { DesignerCardData } from "@/mocks/designer-listing";
import { formatBudgetLabel } from "@/modules/designer/designerListing/lib/utils";

import { Icon } from "@/components/shared/icon/icon";
import { Button, Typography } from "@/components/ui";

type DesignerCardProps = {
  designer: DesignerCardData;
  className?: string;
};

function DesignerCard({ designer, className }: DesignerCardProps) {
  const [isSaved, setIsSaved] = React.useState(false);
  const coverImageSrc = designer.avatarSrc ?? designer.portfolioSrcs[0];

  return (
    <article
      className={cn(
        "group flex flex-col items-center gap-8 rounded-3xl border border-canvas bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md md:flex-row",
        className,
      )}
    >
      <div className="relative h-56 w-full shrink-0 overflow-hidden rounded-2xl md:w-56">
        <Image
          src={coverImageSrc}
          alt={designer.name}
          fill
          className="object-cover transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, 224px"
        />
      </div>

      <div className="w-full grow space-y-5 text-center md:text-left">
        <div className="flex flex-col gap-2">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-start">
            <div className="w-full">
              <div className="flex flex-wrap items-center justify-center gap-3 md:justify-start">
                <Typography
                  variant="headline4"
                  color="default"
                  className="uppercase tracking-tight text-cta-dark"
                  as="h4"
                >
                  {designer.name}
                </Typography>
                {designer.isVerified ? (
                  <span className="inline-flex items-center gap-1 rounded-full border border-sky-500/20 bg-sky-500/10 px-2 py-0.5">
                    <Icon
                      icon={SealCheck}
                      size="xs"
                      weight="fill"
                      className="text-sky-700"
                    />
                    <Typography
                      variant="caption"
                      className="font-bold uppercase tracking-widest text-sky-700"
                      as="span"
                    >
                      Verified
                    </Typography>
                  </span>
                ) : null}
              </div>
              <Typography
                variant="bodySmall"
                color="muted"
                className="mt-1 text-contact-body"
                as="p"
              >
                {designer.location}
              </Typography>
            </div>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-pressed={isSaved}
              aria-label={isSaved ? "Remove saved designer" : "Save designer"}
              onClick={() => setIsSaved((saved) => !saved)}
              className="hidden text-contact-body transition-colors hover:scale-105 hover:bg-transparent active:bg-transparent md:block"
            >
              <Icon
                icon={BookmarkSimple}
                size="md"
                weight={isSaved ? "fill" : "regular"}
                className={isSaved ? "text-primary" : "text-contact-body"}
              />
            </Button>
          </div>

          <div className="flex flex-wrap justify-center gap-2 md:justify-start">
            {designer.styles.map((style) => (
              <span
                key={style}
                className="rounded-full border border-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-contact-body"
              >
                {style}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-6 pt-2">
            <div>
              <Typography
                variant="caption"
                color="muted"
                className="uppercase tracking-widest text-contact-body"
                as="p"
              >
                Experience
              </Typography>
              <Typography
                variant="bodySmallBold"
                color="default"
                className="mt-1 uppercase text-cta-dark"
                as="p"
              >
                {designer.yearsExperience}+ YRS
              </Typography>
            </div>

            <div>
              <Typography
                variant="caption"
                color="muted"
                className="uppercase tracking-widest text-contact-body"
                as="p"
              >
                Rating
              </Typography>
              <div className="mt-1 flex items-center justify-center gap-1 md:justify-start">
                <Icon
                  icon={Star}
                  size="sm"
                  weight="fill"
                  className="text-primary"
                />
                <Typography
                  variant="bodySmallBold"
                  color="default"
                  className="text-cta-dark"
                  as="span"
                >
                  {designer.rating.toFixed(1)}
                </Typography>
              </div>
            </div>

            <div>
              <Typography
                variant="caption"
                color="muted"
                className="uppercase tracking-widest text-contact-body"
                as="p"
              >
                Starting Budget
              </Typography>
              <Typography
                variant="bodySmallBold"
                color="default"
                className="mt-1 text-cta-dark"
                as="p"
              >
                {formatBudgetLabel(designer.estimatedBudget)}
              </Typography>
            </div>
          </div>
        </div>
        <div className="flex w-full shrink-0 flex-col justify-center items-end gap-4 border-t border-primary/10 pt-6 md:w-auto md:pt-0">
          <Button variant="link" asChild className="cursor-pointer">
            <Link
              href={designer.profileHref}
              className="group/view-profile inline-flex items-end "
            >
              <span>View Profile</span>
              <Icon
                icon={ArrowRight}
                iconVariant="lucide"
                size="sm"
                color="inherit"
                className="transition-transform duration-200 ease-in-out group-hover/view-profile:translate-x-1 group-active/view-profile:translate-x-1"
              />
            </Link>
          </Button>

          <Button
            type="button"
            variant="outline"
            aria-pressed={isSaved}
            onClick={() => setIsSaved((saved) => !saved)}
            className="h-auto w-full items-center justify-center gap-2 rounded-full border-primary/10 px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-cta-dark hover:bg-canvas md:hidden"
          >
            <Icon
              icon={BookmarkSimple}
              size="sm"
              weight={isSaved ? "fill" : "regular"}
              className={isSaved ? "text-primary" : "text-cta-dark"}
            />
            Save Designer
          </Button>
        </div>
      </div>
    </article>
  );
}

DesignerCard.displayName = "DesignerCard";

export { DesignerCard };
