"use client";

import * as React from "react";

import { Bell, Plus } from "@/icons/lucide";
import Link from "next/link";
import { toast } from "sonner";

import { cn } from "@/lib/utils";

import { Icon } from "@/icons/Icon";
import { Button, Typography } from "@/components/ui";

export type HomeownerPageHeaderProps = {
  /** Small uppercase line (Figma dev: ~10px, tracking). */
  eyebrow: string;
  /**
   * Overview: set for “Welcome back, {name}”. Other screens: omit and pass `title`.
   */
  welcomeFirstName?: string;
  /**
   * Section screens: main heading. Ignored when `welcomeFirstName` is set.
   */
  title?: string;
  newProjectHref?: string;
  className?: string;
};

function HomeownerPageHeader({
  eyebrow,
  welcomeFirstName,
  title,
  newProjectHref = "/homeowner/requirements/post",
  className,
}: HomeownerPageHeaderProps) {
  const heading =
    welcomeFirstName != null && welcomeFirstName.length > 0
      ? `Welcome back, ${welcomeFirstName}`
      : (title ?? "");

  return (
    <header
      className={cn(
        "flex flex-col gap-4 sm:gap-6 lg:flex-row lg:items-end lg:justify-between",
        className,
      )}
    >
      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
          {eyebrow}
        </p>
        <Typography variant="headline3">{heading}</Typography>
      </div>
      <div className="flex shrink-0 items-center gap-3 sm:gap-4">
        <Button
          variant="plain"
          type="button"
          onClick={() => toast.info("You have no new notifications.")}
          className="relative flex size-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          aria-label="Notifications"
        >
          <Icon
            icon={Bell}
            iconVariant="lucide"
            size="md"
            className="text-muted-foreground"
          />
          <span
            className="absolute right-1.5 top-1.5 size-2 rounded-full bg-primary"
            aria-hidden
          />
        </Button>
        <Button
          variant="primary"
          size="md"
          className="gap-2 rounded-lg px-5"
          asChild
        >
          <Link href={newProjectHref}>
            <Icon
              icon={Plus}
              iconVariant="lucide"
              size="sm"
              className="text-white"
            />
            New Project
          </Link>
        </Button>
      </div>
    </header>
  );
}

HomeownerPageHeader.displayName = "HomeownerPageHeader";

export { HomeownerPageHeader };
