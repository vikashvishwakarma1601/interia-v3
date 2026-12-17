"use client";

import * as React from "react";

import { InstagramLogo, LinkedinLogo } from "@phosphor-icons/react";
import Link from "next/link";

import { cn } from "@/lib/utils";

import { Icon } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui";

interface DesignerProfileSlimFooterProps {
  className?: string;
}

function DesignerProfileSlimFooter({
  className,
}: DesignerProfileSlimFooterProps) {
  return (
    <footer
      className={cn(
        "border-t border-primary/10 bg-card px-6 py-10 lg:px-20",
        className,
      )}
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <span className="size-6 rounded bg-primary" aria-hidden />
          <Typography
            variant="bodyBold"
            color="default"
            className="font-bold text-foreground"
            as="span"
          >
            Interia
          </Typography>
        </div>
        <nav className="flex flex-wrap gap-6 opacity-60" aria-label="Legal">
          <Link
            href="/privacy"
            className="text-sm text-foreground transition-colors hover:text-primary"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms"
            className="text-sm text-foreground transition-colors hover:text-primary"
          >
            Terms of Service
          </Link>
          <Link
            href="/how-it-works"
            className="text-sm text-foreground transition-colors hover:text-primary"
          >
            Support
          </Link>
        </nav>
        <div className="flex gap-4 opacity-50">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <Icon
              icon={InstagramLogo}
              size="md"
              color="inherit"
              className="text-foreground"
            />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <Icon
              icon={LinkedinLogo}
              size="md"
              color="inherit"
              className="text-foreground"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}

DesignerProfileSlimFooter.displayName = "DesignerProfileSlimFooter";

export { DesignerProfileSlimFooter };
