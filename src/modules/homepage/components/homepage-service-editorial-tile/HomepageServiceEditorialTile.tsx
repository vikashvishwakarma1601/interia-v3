import * as React from "react";

import { SealCheck } from "@phosphor-icons/react";
import Image from "next/image";

import { cn } from "@/lib/utils";

import { Icon } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui";

type TileVariant = "tall" | "wide" | "square";

interface HomepageServiceEditorialTileProps {
  title: string;
  badge: string;
  description?: string;
  imageSrc: string;
  variant: TileVariant;
  className?: string;
}

function HomepageServiceEditorialTile({
  title,
  badge,
  description,
  imageSrc,
  variant,
  className,
}: HomepageServiceEditorialTileProps) {
  const aspect =
    variant === "tall"
      ? "aspect-[3/4] lg:aspect-auto lg:min-h-[36rem]"
      : variant === "wide"
        ? "aspect-[16/9]"
        : "aspect-[4/5]";

  return (
    <article className={cn("group flex flex-col gap-4", className)}>
      <div className={cn("media-zoom relative rounded-card", aspect)}>
        <Image
          src={imageSrc}
          alt=""
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 40vw, 100vw"
        />
      </div>
      <div className="flex flex-col gap-2 px-1">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Icon icon={SealCheck} size="sm" color="inherit" />
          <Typography as="span" variant="overline">
            {badge}
          </Typography>
        </div>
        <Typography as="h3" variant="headline3" className="text-foreground">
          {title}
        </Typography>
        {description ? (
          <Typography
            as="p"
            variant="bodySmall"
            className="max-w-md text-muted-foreground"
          >
            {description}
          </Typography>
        ) : null}
      </div>
    </article>
  );
}

HomepageServiceEditorialTile.displayName = "HomepageServiceEditorialTile";

export { HomepageServiceEditorialTile };
export type { HomepageServiceEditorialTileProps };
