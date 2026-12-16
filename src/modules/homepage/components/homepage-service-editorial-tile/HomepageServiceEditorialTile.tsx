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
  const minHeights =
    variant === "tall"
      ? "min-h-80 lg:min-h-full"
      : variant === "wide"
        ? "min-h-56"
        : "min-h-52";

  return (
    <article
      className={cn(
        "relative overflow-hidden rounded-3xl shadow-xl shadow-black/10",
        minHeights,
        className,
      )}
    >
      <Image
        src={imageSrc}
        alt=""
        fill
        className="object-cover"
        sizes="(min-width: 1024px) 40vw, 100vw"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
        aria-hidden
      />
      <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1.5 shadow-lg backdrop-blur-md">
        <Icon
          icon={SealCheck}
          size="sm"
          color="inherit"
          className="text-white"
        />
        <Typography
          as="span"
          variant="caption"
          className="font-bold uppercase tracking-wide text-white"
        >
          {badge}
        </Typography>
      </div>
      <div className="absolute inset-x-0 bottom-0 p-6">
        <Typography
          as="h3"
          variant="headline3"
          className={cn(
            "font-semibold text-white drop-shadow-sm",
            variant === "square" && "text-lg lg:text-xl",
          )}
        >
          {title}
        </Typography>
        {description ? (
          <Typography
            as="p"
            variant="bodySmall"
            className="mt-2 max-w-md text-white/85"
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
