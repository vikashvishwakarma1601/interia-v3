"use client";

import * as React from "react";

import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";

import { cn } from "@/lib/utils";

const typographyVariants = cva("font-sans", {
  variants: {
    variant: {
      display: cn(
        "font-display font-normal tracking-[-0.02em]",
        "text-[2.75rem] leading-[1]",
        "sm:text-[3.75rem] sm:leading-[0.95]",
        "lg:text-[4.5rem]",
        "xl:text-[5.5rem] xl:leading-[0.95]",
      ),
      headline1: cn(
        "font-display font-normal tracking-[-0.02em]",
        "text-[2.25rem] leading-[1.05]",
        "md:text-[3.25rem]",
        "lg:text-[4.5rem] lg:leading-[0.95]",
      ),
      headline2: cn(
        "font-display font-normal tracking-[-0.02em]",
        "text-[1.75rem] leading-[1.1]",
        "md:text-[2.125rem]",
      ),
      headline3: cn(
        "font-display font-normal tracking-[-0.02em]",
        "text-[1.375rem] leading-[1.15]",
        "md:text-[1.625rem]",
      ),
      headline4: cn(
        "font-sans font-medium tracking-[-0.01em]",
        "text-[1.0625rem] leading-[1.35]",
        "md:text-[1.125rem]",
      ),
      subtitle1: "text-[1.125rem] leading-[1.6] font-normal",
      subtitle2: "text-base leading-[1.5] font-medium",
      body: "text-base leading-[1.6] font-normal",
      bodyMedium: "text-base leading-[1.5] font-medium tracking-[0.01em]",
      bodyBold: "text-base leading-[1.5] font-semibold tracking-[0.01em]",
      bodySmall: "text-sm leading-[1.5] font-normal",
      bodySmallMedium: "text-sm leading-[1.5] font-medium tracking-[0.01em]",
      bodySmallBold: "text-sm leading-[1.5] font-semibold tracking-[0.01em]",
      caption: "text-xs leading-[1.4] font-normal tracking-[0.04em]",
      label: "text-xs leading-[1.4] font-medium tracking-[0.04em]",
      overline:
        "text-[0.8125rem] leading-[1.2] font-medium uppercase tracking-[0.04em]",
    },
    color: {
      default: "text-foreground",
      primary: "text-primary",
      muted: "text-muted-foreground",
      error: "text-destructive",
      success: "text-success",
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
