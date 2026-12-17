"use client";

import * as React from "react";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { HOMEOWNER_DASHBOARD_NAV } from "@/modules/homeowner/data/HomeownerDashboardNav";
import { isHomeownerNavActive } from "@/modules/homeowner/utils";

import { Avatar } from "@/components/shared/avatar/avatar";
import { Icon } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui";

const SIDEBAR_USER = {
  name: "Elena Rossi",
  subtitle: "View Profile",
  href: "/homeowner/profile",
  avatarSrc:
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&q=80",
} as const;

function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 flex min-h-0 w-full shrink-0 flex-col border-border bg-card lg:max-h-dvh lg:w-64 lg:border-r">
      <div className="px-6 pb-4 pt-6 lg:px-8 lg:pb-8">
        <Typography
          variant="headline4"
          color="primary"
          className="text-lg text-primary"
          as="p"
        >
          Homeowner Hub
        </Typography>
        <Typography
          variant="overline"
          color="muted"
          className="mt-1 text-muted-foreground tracking-widest"
          as="p"
        >
          Premium Member
        </Typography>
      </div>

      <nav
        className="flex gap-1 overflow-x-auto px-2 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] lg:min-h-0 lg:flex-1 lg:flex-col lg:overflow-x-visible lg:overflow-y-auto lg:pb-0 [&::-webkit-scrollbar]:hidden"
        aria-label="Homeowner dashboard"
      >
        {HOMEOWNER_DASHBOARD_NAV.map(({ href, label, icon }) => {
          const active = isHomeownerNavActive(pathname, href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex shrink-0 items-center gap-2 rounded-lg px-3 py-2.5 transition-colors lg:gap-3 lg:px-4 lg:py-3",
                active
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <Icon
                icon={icon}
                iconVariant="lucide"
                size="md"
                color="inherit"
                className={cn(active ? "text-primary" : "text-muted-foreground")}
              />
              <Typography
                variant="bodySmallBold"
                color="inherit"
                className={cn(
                  "text-sm tracking-wide",
                  active ? "text-primary" : "text-muted-foreground",
                )}
                as="span"
              >
                {label}
              </Typography>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto border-t border-border px-6 py-6">
        <Link
          href={SIDEBAR_USER.href}
          className="flex items-center gap-3 rounded-lg px-2 py-1 transition-colors hover:bg-muted"
        >
          <Avatar
            src={SIDEBAR_USER.avatarSrc}
            alt=""
            fallback="ER"
            size="md"
            className="size-10"
          />
          <div className="min-w-0">
            <Typography
              variant="caption"
              color="default"
              className="font-bold text-foreground"
              as="p"
            >
              {SIDEBAR_USER.name}
            </Typography>
            <Typography
              variant="caption"
              color="muted"
              className="text-muted-foreground"
              as="p"
            >
              {SIDEBAR_USER.subtitle}
            </Typography>
          </div>
        </Link>
      </div>
    </aside>
  );
}

DashboardSidebar.displayName = "DashboardSidebar";

export { DashboardSidebar };
