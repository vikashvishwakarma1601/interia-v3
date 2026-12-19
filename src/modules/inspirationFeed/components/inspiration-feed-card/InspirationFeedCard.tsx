"use client";

import { BookmarkSimple, Heart } from "@/icons/phosphor";
import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

import { Avatar } from "@/components/shared/avatar/avatar";
import { Icon } from "@/icons/Icon";
import { Button, Typography } from "@/components/ui";

export interface InspirationFeedCardProps {
  id: string;
  title: string;
  imageUrl: string;
  /** Room or category label shown on the image (e.g. Living Room). */
  roomLabel: string;
  designerName: string;
  designerAvatarUrl: string;
  href: string;
  onFollowClick?: () => void;
  className?: string;
}

function InspirationFeedCard({
  id,
  title,
  imageUrl,
  roomLabel,
  designerName,
  designerAvatarUrl,
  href,
  onFollowClick,
  className,
}: InspirationFeedCardProps) {
  return (
    <article
      className={cn("flex flex-col gap-4", className)}
      data-inspiration-card={id}
    >
      <Link
        href={href}
        className={cn(
          "group relative block aspect-3/4 overflow-hidden rounded-2xl bg-muted",
          "outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
        )}
        aria-labelledby={`inspiration-card-title-${id}`}
      >
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 360px"
        />
        <div
          className={cn(
            "absolute left-4 top-3 z-10 rounded-full border border-background/20 bg-card/90 px-3 py-1 shadow-sm backdrop-blur-md",
            "flex items-center justify-center",
          )}
          aria-hidden
        >
          <Typography
            variant="caption"
            color="default"
            className="font-bold tracking-wide text-foreground"
            as="span"
          >
            {roomLabel}
          </Typography>
        </div>
        <div className="absolute right-4 top-4 z-10 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <span
            className="inline-flex size-10 items-center justify-center rounded-full border border-background/20 bg-card/90 shadow-sm backdrop-blur-md"
            aria-hidden
          >
            <Icon
              icon={Heart}
              size="sm"
              color="inherit"
              className="text-foreground"
            />
          </span>
        </div>
        <div className="absolute inset-x-[5%] bottom-4 z-10 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <span className="relative flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-2.5 shadow-lg shadow-primary/30">
            <Icon
              icon={BookmarkSimple}
              size="sm"
              color="inherit"
              className="text-white"
              weight="bold"
            />
            <Typography
              variant="bodySmallBold"
              color="inherit"
              className="text-white"
              as="span"
            >
              Save to Moodboard
            </Typography>
          </span>
        </div>
      </Link>

      <div className="flex flex-col gap-2">
        <Typography
          id={`inspiration-card-title-${id}`}
          variant="bodyBold"
          color="default"
          className="text-base leading-5 text-foreground"
          as="h3"
        >
          {title}
        </Typography>
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <Avatar src={designerAvatarUrl} alt={designerName} size="xs" />
            <Typography
              variant="bodySmallMedium"
              color="muted"
              className="truncate"
            >
              {designerName}
            </Typography>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onFollowClick?.();
            }}
          >
            <Typography
              variant="label"
              color="primary"
              className="text-xs font-bold uppercase tracking-wide"
              as="span"
            >
              Follow
            </Typography>
          </Button>
        </div>
      </div>
    </article>
  );
}

InspirationFeedCard.displayName = "InspirationFeedCard";

export { InspirationFeedCard };
