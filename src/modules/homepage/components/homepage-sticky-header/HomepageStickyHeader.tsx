"use client";

import * as React from "react";

import { List, X } from "@phosphor-icons/react";
import Link from "next/link";

import { cn } from "@/lib/utils";
import {
  HomepageAudiencePillToggle,
  type HomepageAudience,
} from "@/modules/homepage/components/homepage-audience-pill-toggle/HomepageAudiencePillToggle";

import { Icon } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui";

export interface HomepageStickyNavItem {
  label: string;
  href: string;
}

interface HomepageStickyHeaderProps {
  brand: string;
  navItems: HomepageStickyNavItem[];
  activeHref?: string;
  audience: HomepageAudience;
  onAudienceChange: (next: HomepageAudience) => void;
  className?: string;
}

function HomepageStickyHeader({
  brand,
  navItems,
  activeHref,
  audience,
  onAudienceChange,
  className,
}: HomepageStickyHeaderProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b border-border bg-background/85 shadow-[0px_8px_32px_0px_rgba(27,28,27,0.04)] backdrop-blur-md",
        className,
      )}
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4 lg:px-8">
        <Link href="/" className="shrink-0">
          <Typography
            as="span"
            variant="headline4"
            className="font-bold tracking-tight text-foreground"
          >
            {brand}
          </Typography>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {navItems.map((item) => {
            const active = activeHref != null && item.href === activeHref;
            return (
              <Link
                key={item.href + item.label}
                href={item.href}
                className={cn(
                  "text-sm font-medium transition-colors",
                  active
                    ? "border-b border-primary pb-1 text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-6 lg:flex">
          <HomepageAudiencePillToggle
            value={audience}
            onChange={onAudienceChange}
          />
          <Link
            href="/designer"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Browse professionals
          </Link>
          <Link
            href="/auth/create-account"
            className="inline-flex min-h-11 items-center rounded-full bg-primary px-6 py-2.5 text-[0.8125rem] font-semibold tracking-[0.04em] text-primary-foreground uppercase transition-colors duration-500 ease-decore hover:bg-primary-hover"
          >
            Get started
          </Link>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-foreground lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon icon={open ? X : List} size="lg" color="inherit" />
        </button>
      </div>

      {open ? (
        <div className="border-t border-border bg-background px-6 py-4 lg:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile primary">
            {navItems.map((item) => (
              <Link
                key={item.href + item.label}
                href={item.href}
                className="text-sm font-medium text-foreground"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <HomepageAudiencePillToggle
              value={audience}
              onChange={onAudienceChange}
              className="mt-2"
            />
            <Link
              href="/auth/create-account"
              className="mt-2 inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-6 py-3 text-center text-[0.8125rem] font-semibold tracking-[0.04em] text-primary-foreground uppercase"
              onClick={() => setOpen(false)}
            >
              Get started
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

HomepageStickyHeader.displayName = "HomepageStickyHeader";

export { HomepageStickyHeader };
