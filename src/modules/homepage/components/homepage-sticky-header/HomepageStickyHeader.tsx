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
        "sticky top-0 z-50 w-full border-b border-atelier-border bg-atelier-warm/85 shadow-[0px_8px_32px_0px_rgba(27,28,27,0.04)] backdrop-blur-md",
        className,
      )}
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4 lg:px-8">
        <Link href="/" className="shrink-0">
          <Typography
            as="span"
            variant="headline4"
            className="font-bold tracking-tight text-atelier-ink"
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
                    ? "border-b border-atelier-accent pb-1 text-atelier-ink"
                    : "text-atelier-body hover:text-atelier-ink",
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
            className="text-sm font-medium text-atelier-body transition-colors hover:text-atelier-ink"
          >
            Browse professionals
          </Link>
          <Link
            href="/auth/create-account"
            className="rounded-2xl bg-linear-to-r from-atelier-accent to-atelier-accent-end px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-95"
          >
            Get started
          </Link>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-atelier-ink lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon icon={open ? X : List} size="lg" color="inherit" />
        </button>
      </div>

      {open ? (
        <div className="border-t border-atelier-border bg-atelier-warm px-6 py-4 lg:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile primary">
            {navItems.map((item) => (
              <Link
                key={item.href + item.label}
                href={item.href}
                className="text-sm font-medium text-atelier-ink"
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
              className="mt-2 rounded-2xl bg-linear-to-r from-atelier-accent to-atelier-accent-end px-6 py-3 text-center text-sm font-semibold text-white"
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
