"use client";

import * as React from "react";

import Link from "next/link";

import { cn } from "@/lib/utils";

import { Typography, buttonVariants } from "@/components/ui";

interface WorkWithBestBannerProps {
  title: string;
  description: string;
  actionHref: string;
  actionLabel: string;
  designerAvatarUrls: readonly string[];
  overflowLabel: string;
  className?: string;
}

function WorkWithBestBanner({
  title,
  description,
  actionHref,
  actionLabel,
  designerAvatarUrls,
  overflowLabel,
  className,
}: WorkWithBestBannerProps) {
  const stack = designerAvatarUrls.slice(0, 4);

  return (
    <section
      className={cn(
        "flex flex-col gap-10 rounded-3xl bg-primary/5 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-8",
        className,
      )}
    >
      <div className="flex max-w-md flex-col gap-3">
        <Typography variant="headline2" color="default" as="h2">
          {title}
        </Typography>
        <Typography
          variant="body"
          color="muted"
          className="text-muted-foreground"
        >
          {description}
        </Typography>
        <div className="pt-1">
          <Link
            href={actionHref}
            className={cn(
              buttonVariants({ variant: "primary", size: "sm" }),
              "inline-flex bg-primary text-white hover:bg-primary/90",
            )}
          >
            {actionLabel}
          </Link>
        </div>
      </div>
      <div className="flex items-center justify-center pr-0 md:justify-end md:pr-4">
        <div className="flex items-center">
          {stack.map((url, i) => (
            <span
              key={`${url}-${i}`}
              className={cn(
                "size-16 shrink-0 rounded-full border-4 border-canvas bg-cover bg-center shadow-sm",
                i > 0 && "-ml-4",
              )}
              style={{ backgroundImage: `url(${url})` }}
              aria-hidden
            />
          ))}
          <span
            className="-ml-4 flex size-16 shrink-0 items-center justify-center rounded-full border-4 border-canvas bg-primary text-center shadow-sm"
            aria-hidden
          >
            <Typography
              variant="bodyBold"
              color="inherit"
              className="text-base text-white"
              as="span"
            >
              {overflowLabel}
            </Typography>
          </span>
        </div>
      </div>
    </section>
  );
}

WorkWithBestBanner.displayName = "WorkWithBestBanner";

export { WorkWithBestBanner };
export type { WorkWithBestBannerProps };
