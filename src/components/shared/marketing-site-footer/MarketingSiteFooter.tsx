"use client";

import * as React from "react";

import {
  InstagramLogo,
  LinkedinLogo,
  TwitterLogo,
} from "@phosphor-icons/react";
import Link from "next/link";

import { cn } from "@/lib/utils";

import { Icon } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui";

interface FooterLink {
  label: string;
  href: string;
}

interface MarketingSiteFooterProps {
  brandDescription: string;
  resourcesLinks: FooterLink[];
  companyLinks: FooterLink[];
  copyright: string;
  legalLinks: FooterLink[];
  className?: string;
}

function MarketingSiteFooter({
  brandDescription,
  resourcesLinks,
  companyLinks,
  copyright,
  legalLinks,
  className,
}: MarketingSiteFooterProps) {
  return (
    <footer
      className={cn(
        "border-t border-primary/10 bg-card pt-12 pb-12 md:px-12 lg:px-20",
        className,
      )}
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-6 md:px-0">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-6 md:col-span-2">
            <div className="flex items-center gap-3">
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary">
                <Typography
                  variant="caption"
                  color="inherit"
                  className="font-normal text-white"
                  as="span"
                >
                  I
                </Typography>
              </span>
              <Typography
                variant="headline4"
                color="default"
                className="font-normal tracking-tight"
                as="span"
              >
                Interia
              </Typography>
            </div>
            <Typography
              variant="body"
              color="muted"
              className="max-w-sm text-muted-foreground"
            >
              {brandDescription}
            </Typography>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary/15"
                aria-label="Instagram"
              >
                <Icon
                  icon={InstagramLogo}
                  size="sm"
                  color="inherit"
                  className="text-primary"
                />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary/15"
                aria-label="Twitter"
              >
                <Icon
                  icon={TwitterLogo}
                  size="sm"
                  color="inherit"
                  className="text-primary"
                />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary/15"
                aria-label="LinkedIn"
              >
                <Icon
                  icon={LinkedinLogo}
                  size="sm"
                  color="inherit"
                  className="text-primary"
                />
              </a>
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <Typography variant="bodySmallBold" color="default" as="h3">
              Resources
            </Typography>
            <ul className="flex flex-col gap-4">
              {resourcesLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-6">
            <Typography variant="bodySmallBold" color="default" as="h3">
              Company
            </Typography>
            <ul className="flex flex-col gap-4">
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-6 border-t border-border pt-8 md:flex-row md:items-center md:justify-between">
          <Typography
            variant="bodySmall"
            color="muted"
            className="text-muted-foreground"
            as="p"
          >
            {copyright}
          </Typography>
          <div className="flex flex-wrap gap-8">
            {legalLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

MarketingSiteFooter.displayName = "MarketingSiteFooter";

export { MarketingSiteFooter };
export type { MarketingSiteFooterProps };
