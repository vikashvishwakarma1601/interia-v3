"use client";

import * as React from "react";

import { Clock } from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { HOMEOWNER_UPCOMING_CONSULTATIONS } from "@/mocks/homeowner-overview";

import { Icon } from "@/components/shared/icon/icon";
import { Button, Typography } from "@/components/ui";

type OverviewEngagementAsideProps = { className?: string };

function OverviewEngagementAside({ className }: OverviewEngagementAsideProps) {
  return (
    <aside
      className={cn(
        "flex flex-col rounded-xl border border-slate-100 border-l-4 border-l-primary bg-white p-6 shadow-sm sm:px-4 sm:py-8 lg:col-span-4",
        className,
      )}
    >
      <Typography
        variant="overline"
        color="muted"
        className="text-slate-400 tracking-widest"
        as="p"
      >
        Engagement Calendar
      </Typography>
      <Typography
        variant="headline4"
        color="default"
        className="mt-3 text-balance text-cta-dark"
        as="h2"
      >
        Upcoming Consultations
      </Typography>

      <ul className="mt-6 flex flex-col gap-5">
        {HOMEOWNER_UPCOMING_CONSULTATIONS.map((c) => {
          const dim = "dimmed" in c && c.dimmed === true;
          return (
            <li
              key={c.id}
              className={cn(
                "flex flex-col gap-4 border-b border-slate-100 pb-2",
                dim && "opacity-60",
              )}
            >
              <div
                className={cn(
                  "flex gap-2 size-8 w-32  shrink-0 items-center justify-center rounded-xl text-sm font-bold",
                  dim
                    ? "bg-slate-100 text-slate-500"
                    : "bg-primary/10 text-primary",
                )}
              >
                <span className="text-xs font-bold uppercase leading-none">
                  {c.month}
                </span>
                <span className="text-lg font-bold leading-tight">{c.day}</span>
              </div>
              <div className="min-w-0">
                <Typography
                  variant="bodySmallBold"
                  color="default"
                  className="text-cta-dark"
                  as="p"
                >
                  {c.title}
                </Typography>
                <div className="mt-1 flex items-center gap-1.5 text-slate-500">
                  <Icon
                    icon={Clock}
                    iconVariant="lucide"
                    size="xs"
                    color="inherit"
                  />
                  <Typography variant="caption" color="muted" as="span">
                    {c.timeLabel}
                  </Typography>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-4 pt-4">
        <Typography
          variant="overline"
          color="muted"
          className="tracking-widest text-slate-400"
          as="p"
        >
          Quick Actions
        </Typography>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button
            variant="outline"
            size="sm"
            className="rounded-lg border-0 bg-canvas text-cta-dark hover:bg-canvas"
            asChild
          >
            <Link href="/homeowner/consultation">Book Expert</Link>
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="rounded-lg border-0 bg-canvas text-cta-dark hover:bg-canvas"
            asChild
          >
            <Link href="/homeowner/consultation">Full Schedule</Link>
          </Button>
        </div>
      </div>
    </aside>
  );
}

OverviewEngagementAside.displayName = "OverviewEngagementAside";

export { OverviewEngagementAside };
