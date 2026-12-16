import * as React from "react";

import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Size & color maps                                                 */
/* ------------------------------------------------------------------ */

const sizeMap = {
  xs: "size-3",
  sm: "size-4",
  md: "size-5",
  lg: "size-6",
  xl: "size-8",
} as const;

/** Pixel size passed to Lucide’s `size` prop (matches size-* classes). */
const lucideSizePx = {
  xs: 12,
  sm: 16,
  md: 20,
  lg: 24,
  xl: 32,
} as const;

const colorMap = {
  default: "text-zinc-900 dark:text-zinc-100",
  muted: "text-zinc-400 dark:text-zinc-500",
  primary: "text-violet-600 dark:text-violet-400",
  destructive: "text-red-600 dark:text-red-400",
  success: "text-emerald-600 dark:text-emerald-400",
  warning: "text-amber-600 dark:text-amber-400",
  inherit: "text-current",
} as const;

/* ------------------------------------------------------------------ */
/*  Icon component                                                    */
/* ------------------------------------------------------------------ */

type SvgIconComponent = React.ForwardRefExoticComponent<
  React.SVGProps<SVGSVGElement> & {
    size?: number | string;
  } & React.RefAttributes<SVGSVGElement>
>;

type PhosphorIconProps = {
  iconVariant?: "phosphor";
  icon: PhosphorIcon;
  size?: keyof typeof sizeMap;
  color?: keyof typeof colorMap;
  weight?: "thin" | "light" | "regular" | "bold" | "fill" | "duotone";
  className?: string;
  "aria-label"?: string;
  "aria-hidden"?: boolean;
};

type LucideIconProps = {
  iconVariant: "lucide";
  icon: LucideIcon;
  size?: keyof typeof sizeMap;
  color?: keyof typeof colorMap;
  weight?: never;
  className?: string;
  "aria-label"?: string;
  "aria-hidden"?: boolean;
};

/** Local SVGs from `@/components/shared/icons` (no `weight` prop). */
type CustomSvgIconProps = {
  iconVariant: "custom";
  icon: SvgIconComponent;
  size?: keyof typeof sizeMap;
  color?: keyof typeof colorMap;
  weight?: never;
  className?: string;
  "aria-label"?: string;
  "aria-hidden"?: boolean;
};

type IconProps = PhosphorIconProps | LucideIconProps | CustomSvgIconProps;

function Icon(props: IconProps) {
  const {
    icon: IconComponent,
    size = "md",
    color = "default",
    className,
    "aria-label": ariaLabel,
    "aria-hidden": ariaHidden,
  } = props;
  const isDecorative = !ariaLabel;
  const classes = cn(
    sizeMap[size],
    colorMap[color as keyof typeof colorMap],
    "shrink-0 transition-colors duration-150",
    className,
  );

  if (props.iconVariant === "lucide") {
    const Lucide = IconComponent as LucideIcon;
    return (
      <Lucide
        size={lucideSizePx[size ?? "md"]}
        strokeWidth={1.75}
        aria-label={ariaLabel}
        aria-hidden={isDecorative || ariaHidden}
        className={classes}
      />
    );
  }

  if (props.iconVariant === "custom") {
    const Custom = IconComponent as SvgIconComponent;
    return (
      <Custom
        aria-label={ariaLabel}
        aria-hidden={isDecorative || ariaHidden}
        className={classes}
      />
    );
  }

  const { weight = "regular" } = props;
  const Phosphor = IconComponent as PhosphorIcon;
  return (
    <Phosphor
      weight={weight}
      aria-label={ariaLabel}
      aria-hidden={isDecorative || ariaHidden}
      className={classes}
    />
  );
}

Icon.displayName = "Icon";

export { Icon, sizeMap as iconSizes, colorMap as iconColors, lucideSizePx };
export type { IconProps };
