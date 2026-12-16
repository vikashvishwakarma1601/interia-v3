"use client";

import * as React from "react";

import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";

import { cn } from "@/lib/utils";

const typographyVariants = cva("font-sans", {
  variants: {
    variant: {
      display: cn(
        "text-[40px] leading-[48px] font-semibold tracking-[-0.05em]",
        "md:text-[72px] md:leading-[72px]",
      ),
      headline1: cn(
        "text-[32px] leading-[40px] font-bold",
        "md:text-[40px] md:leading-[48px]",
      ),
      headline2: cn(
        "text-[24px] leading-[32px] font-bold",
        "md:text-[32px] md:leading-[40px]",
      ),
      headline3: cn(
        "text-[20px] leading-[28px] font-bold",
        "md:text-[24px] md:leading-[32px]",
      ),
      headline4: cn(
        "text-[18px] leading-[26px] font-bold",
        "md:text-[20px] md:leading-[28px]",
      ),
      subtitle1: "text-[18px] leading-[28px] font-medium",
      subtitle2: "text-[16px] leading-[24px] font-medium",
      body: "text-[16px] leading-[24px] font-normal",
      bodyMedium: "text-[16px] leading-[24px] font-medium tracking-[0.3px]",
      bodyBold: "text-[16px] leading-[24px] font-bold tracking-[0.3px]",
      bodySmall: "text-[14px] leading-[20px] font-normal",
      bodySmallMedium:
        "text-[14px] leading-[20px] font-medium tracking-[0.3px]",
      bodySmallBold: "text-[14px] leading-[20px] font-bold tracking-[0.3px]",
      caption: "text-[12px] leading-[16px] font-normal",
      label: "text-[12px] leading-[16px] font-medium tracking-[0.3px]",
      overline:
        "text-[12px] leading-[18px] font-bold uppercase tracking-[0.2em]",
    },
    color: {
      default: "text-foreground",
      primary: "text-primary",
      muted: "text-slate-500",
      error: "text-red-600",
      success: "text-emerald-700",
      inherit: "text-inherit",
    },
    align: {
      left: "text-left",
      center: "text-center",
      right: "text-right",
    },
  },
  defaultVariants: {
    variant: "body",
    color: "default",
  },
});

type TypographyVariant = NonNullable<
  VariantProps<typeof typographyVariants>["variant"]
>;

const defaultElementMap: Record<TypographyVariant, React.ElementType> = {
  display: "h1",
  headline1: "h1",
  headline2: "h2",
  headline3: "h3",
  headline4: "h4",
  subtitle1: "p",
  subtitle2: "p",
  body: "p",
  bodyMedium: "p",
  bodyBold: "p",
  bodySmall: "p",
  bodySmallMedium: "p",
  bodySmallBold: "p",
  caption: "span",
  label: "span",
  overline: "span",
};

type TypographyProps = React.HTMLAttributes<HTMLElement> &
  VariantProps<typeof typographyVariants> & {
    as?: React.ElementType;
    asChild?: boolean;
  };

const Typography = React.forwardRef<HTMLElement, TypographyProps>(
  (
    {
      variant = "body",
      color,
      align,
      as,
      asChild = false,
      className,
      children,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild
      ? Slot.Root
      : (as ?? defaultElementMap[variant ?? "body"]);

    return (
      <Comp
        ref={ref}
        className={cn(typographyVariants({ variant, color, align, className }))}
        {...props}
      >
        {children}
      </Comp>
    );
  },
);

Typography.displayName = "Typography";

export { Typography, typographyVariants };
export type { TypographyProps };
