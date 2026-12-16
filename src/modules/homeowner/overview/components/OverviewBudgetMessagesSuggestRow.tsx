"use client";

import * as React from "react";

import { Sparkles } from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";
import {
  HOMEOWNER_BUDGET_SUMMARY,
  HOMEOWNER_RECENT_MESSAGES,
  HOMEOWNER_SUGGESTED_DESIGNERS,
  HOMEOWNER_UNREAD_MESSAGE_COUNT,
} from "@/mocks/homeowner-overview";

import { Avatar } from "@/components/shared/avatar/avatar";
import { Icon } from "@/components/shared/icon/icon";
import { Button, Typography } from "@/components/ui";

function OverviewBudgetMessagesSuggestRow() {
  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <section className="flex flex-col rounded-xl border border-slate-800/80 bg-cta-dark p-6 text-white shadow-sm sm:p-8 lg:col-span-4">
        <Typography
          variant="overline"
          color="inherit"
          className="text-xs font-bold uppercase tracking-widest text-primary"
          as="p"
        >
          Financial Overview
        </Typography>
        <Typography
          variant="bodySmall"
          className="mt-2 text-sm text-white/80"
          as="h2"
        >
          {HOMEOWNER_BUDGET_SUMMARY.title}
        </Typography>
        <p className="mt-1 flex flex-wrap items-baseline gap-2">
          <span className="text-3xl font-extrabold tracking-tight text-white lg:text-4xl">
            {HOMEOWNER_BUDGET_SUMMARY.amountMain}
          </span>
          <span className="text-sm font-bold text-primary">
            {HOMEOWNER_BUDGET_SUMMARY.amountCurrency}
          </span>
        </p>
        <div className="mt-6 flex flex-col gap-5">
          {HOMEOWNER_BUDGET_SUMMARY.rows.map((row) => (
            <div key={row.label}>
              <div className="flex items-center justify-between text-sm text-white/80">
                <span>{row.label}</span>
                <span className="font-semibold text-white">{row.value}</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className={cn(
                    "h-full rounded-full",
                    row.label.includes("Materials")
                      ? "bg-primary"
                      : "bg-slate-500",
                  )}
                  style={{ width: `${row.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        <Button
          variant="ghost"
          size="md"
          className="mt-8 w-full rounded-full border border-white/20 text-white hover:bg-white/10"
          asChild
        >
          <Link href={HOMEOWNER_BUDGET_SUMMARY.ctaHref}>
            {HOMEOWNER_BUDGET_SUMMARY.ctaLabel}
          </Link>
        </Button>
      </section>

      <section className="flex flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8 lg:col-span-5">
        <div className="flex items-center justify-between gap-4">
          <Typography
            variant="headline4"
            color="default"
            className="text-slate-900"
            as="h2"
          >
            Recent Messages
          </Typography>
          <span className="flex size-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
            {HOMEOWNER_UNREAD_MESSAGE_COUNT}
          </span>
        </div>
        <ul className="mt-6 flex flex-col gap-4">
          {HOMEOWNER_RECENT_MESSAGES.map((m) => (
            <li key={m.id}>
              <Link
                href="/homeowner/messages"
                className="flex gap-4 rounded-xl p-2 transition-colors hover:bg-slate-50"
              >
                <Avatar
                  src={m.avatar}
                  alt=""
                  fallback={m.name.slice(0, 2)}
                  className="size-12"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <Typography
                      variant="bodySmallBold"
                      className="text-slate-900"
                      as="span"
                    >
                      {m.name}
                    </Typography>
                    <Typography variant="caption" color="muted" as="span">
                      {m.time}
                    </Typography>
                  </div>
                  <Typography
                    variant="caption"
                    color="muted"
                    className="line-clamp-2"
                    as="p"
                  >
                    {m.preview}
                  </Typography>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <Button
          variant="outline"
          size="md"
          className="mt-4 w-full rounded-full"
          asChild
        >
          <Link href="/homeowner/messages">Open Messenger</Link>
        </Button>
      </section>

      <section className="flex flex-col items-center rounded-2xl border border-dashed border-primary/25 bg-primary/5 p-6 text-center sm:p-8 lg:col-span-3">
        <div className="flex justify-center">
          <div className="rounded-2xl bg-white p-4 shadow-md">
            <Icon
              icon={Sparkles}
              iconVariant="lucide"
              size="lg"
              className="text-primary"
            />
          </div>
        </div>
        <Typography
          variant="headline4"
          color="default"
          className="mt-6 text-slate-900"
          as="h2"
        >
          {HOMEOWNER_SUGGESTED_DESIGNERS.title}
        </Typography>
        <Typography
          variant="bodySmall"
          color="muted"
          className="mt-3 text-pretty"
          as="p"
        >
          {HOMEOWNER_SUGGESTED_DESIGNERS.body}
        </Typography>
        <div className="mt-6 flex justify-center -space-x-3">
          {HOMEOWNER_SUGGESTED_DESIGNERS.avatars.map((src) => (
            <Avatar
              key={src}
              src={src}
              alt=""
              fallback="DS"
              className="size-12 border-2 border-white"
            />
          ))}
        </div>
        <Button
          variant="primary"
          size="md"
          className="mt-8 w-full rounded-full shadow-md"
          asChild
        >
          <Link href="/homeowner/saved-designers">View Matches</Link>
        </Button>
      </section>
    </div>
  );
}

OverviewBudgetMessagesSuggestRow.displayName =
  "OverviewBudgetMessagesSuggestRow";

export { OverviewBudgetMessagesSuggestRow };
