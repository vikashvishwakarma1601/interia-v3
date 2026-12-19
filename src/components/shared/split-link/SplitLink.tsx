import * as React from "react";

import Link from "next/link";

import { cn } from "@/lib/utils";

import { ArrowSlide } from "@/components/shared/arrow-slide/ArrowSlide";
import { CharSwap } from "@/components/shared/char-swap/CharSwap";
import { Button } from "@/components/ui";

interface SplitLinkProps {
  label: string;
  href?: string;
  type?: "button" | "submit";
  variant?: "primary" | "outline";
  className?: string;
  hideLabelOnMobile?: boolean;
  disabled?: boolean;
}

function SplitLink({
  label,
  href,
  type = "button",
  variant = "primary",
  className,
  hideLabelOnMobile = false,
  disabled = false,
}: SplitLinkProps) {
  const filled = variant === "primary";
  const face = cn(
    "split-face transition-colors duration-500 ease-decore",
    filled
      ? "bg-primary text-primary-foreground group-hover/split:bg-primary-hover"
      : "border border-foreground/25 text-foreground group-hover/split:bg-foreground/5",
  );

  const content = (
    <>
      <span
        className={cn(
          face,
          "inline-flex h-[38px] items-center rounded-full px-5 font-sans text-[0.8125rem] font-semibold tracking-[0.04em] uppercase",
          hideLabelOnMobile && "max-sm:hidden",
        )}
      >
        <CharSwap text={label} />
      </span>
      <span
        className={cn(
          face,
          "relative flex size-11 shrink-0 items-center justify-center rounded-full",
        )}
      >
        <ArrowSlide />
      </span>
    </>
  );

  const classes = cn(
    "swap-trigger group/split inline-flex items-center gap-0",
    className,
  );

  if (href) {
    return (
      <Link href={href} aria-label={label} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <Button
      variant="plain"
      type={type}
      aria-label={label}
      disabled={disabled}
      className={cn(
        classes,
        "cursor-pointer disabled:cursor-not-allowed disabled:opacity-60",
      )}
    >
      {content}
    </Button>
  );
}

SplitLink.displayName = "SplitLink";

export { SplitLink };
export type { SplitLinkProps };
