"use client";

import * as React from "react";

import { cva, type VariantProps } from "class-variance-authority";
import { Avatar as RadixAvatar } from "radix-ui";

import { cn } from "@/lib/utils";

const avatarVariants = cva(
  "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-slate-200",
  {
    variants: {
      size: {
        xs: "size-6",
        sm: "size-8",
        md: "size-10",
        lg: "size-14",
        xl: "size-20",
        "2xl": "size-28",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

const fallbackTextSize: Record<string, string> = {
  xs: "text-xs",
  sm: "text-sm",
  md: "text-base",
  lg: "text-xl",
  xl: "text-2xl",
  "2xl": "text-3xl",
};

type AvatarProps = VariantProps<typeof avatarVariants> & {
  src?: string;
  alt?: string;
  fallback?: string;
  className?: string;
};

function Avatar({
  src,
  alt = "",
  fallback,
  size = "md",
  className,
}: AvatarProps) {
  const initials =
    fallback ??
    alt
      .split(" ")
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  return (
    <RadixAvatar.Root className={cn(avatarVariants({ size }), className)}>
      <RadixAvatar.Image
        src={src}
        alt={alt}
        className="size-full object-cover"
      />
      <RadixAvatar.Fallback
        className={cn(
          "flex size-full items-center justify-center bg-primary/10 font-bold text-primary",
          fallbackTextSize[size ?? "md"],
        )}
        delayMs={300}
      >
        {initials}
      </RadixAvatar.Fallback>
    </RadixAvatar.Root>
  );
}

Avatar.displayName = "Avatar";

export { Avatar, avatarVariants };
export type { AvatarProps };
