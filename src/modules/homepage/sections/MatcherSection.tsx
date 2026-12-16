"use client";

import * as React from "react";

import { MapPin, ArrowRight } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";
import {
  HOMEPAGE_MATCHER,
  HOMEPAGE_SECTION_IDS,
} from "@/modules/homepage/data/HomepageConstants";

import { Icon } from "@/components/shared/icon/icon";
import { Typography, Input } from "@/components/ui";

function MatcherSection() {
  const m = HOMEPAGE_MATCHER;
  const [location, setLocation] = React.useState("");
  const [aesthetic, setAesthetic] = React.useState<string>(
    m.aesthetic.options[1]?.id ?? "",
  );
  const [budget, setBudget] = React.useState<string>(m.budget.options[1] ?? "");

  return (
    <section
      id={HOMEPAGE_SECTION_IDS.matcher}
      className="scroll-mt-28 bg-atelier-surface px-6 py-24 lg:px-12"
    >
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[40px] border border-atelier-border bg-white p-8 shadow-xl lg:p-16">
        <div
          className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-atelier-accent/10 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-24 size-80 rounded-full bg-atelier-badge/10 blur-3xl"
          aria-hidden
        />

        <div className="relative flex flex-col gap-12">
          <div className="flex max-w-2xl flex-col gap-4">
            <Typography
              as="p"
              variant="overline"
              className="font-bold tracking-widest text-atelier-accent"
            >
              {m.eyebrow}
            </Typography>
            <Typography
              as="h2"
              className="text-4xl font-extrabold tracking-tight text-atelier-ink lg:text-6xl"
            >
              <span>{m.titleLead}</span>
              <span className="text-atelier-accent">{m.titleAccent}</span>
              <span>{m.titleEnd}</span>
            </Typography>
          </div>

          <form
            className="flex flex-col gap-10"
            onSubmit={(e) => {
              e.preventDefault();
            }}
          >
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex rounded-full border border-atelier-border px-3 py-1 text-xs font-bold text-atelier-accent">
                  {m.location.step}
                </span>
                <Typography
                  as="span"
                  variant="bodyBold"
                  className="text-atelier-ink"
                >
                  {m.location.label}
                </Typography>
              </div>
              <div className="max-w-xl">
                <Input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder={m.location.placeholder}
                  leftElement={<Icon icon={MapPin} size="md" color="muted" />}
                  inputSize="lg"
                  className="border-stone-200 bg-atelier-warm"
                  aria-label={m.location.label}
                />
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex rounded-full border border-atelier-border px-3 py-1 text-xs font-bold text-atelier-accent">
                  {m.aesthetic.step}
                </span>
                <Typography
                  as="span"
                  variant="bodyBold"
                  className="text-atelier-ink"
                >
                  {m.aesthetic.label}
                </Typography>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {m.aesthetic.options.map((opt) => {
                  const selected = aesthetic === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setAesthetic(opt.id)}
                      className={cn(
                        "flex flex-col rounded-2xl border-2 p-4 text-left transition-colors",
                        selected
                          ? "border-atelier-accent bg-atelier-accent/5"
                          : "border-atelier-border bg-white hover:border-atelier-accent/40",
                      )}
                    >
                      <Typography
                        as="span"
                        variant="bodyBold"
                        className="text-atelier-ink"
                      >
                        {opt.label}
                      </Typography>
                      <Typography
                        as="span"
                        variant="caption"
                        className="mt-1 text-atelier-body"
                      >
                        {opt.hint}
                      </Typography>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex rounded-full border border-atelier-border px-3 py-1 text-xs font-bold text-atelier-accent">
                  {m.budget.step}
                </span>
                <Typography
                  as="span"
                  variant="bodyBold"
                  className="text-atelier-ink"
                >
                  {m.budget.label}
                </Typography>
              </div>
              <div className="flex flex-wrap gap-3">
                {m.budget.options.map((opt) => {
                  const selected = budget === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setBudget(opt)}
                      className={cn(
                        "rounded-full border px-5 py-2 text-sm font-medium transition-colors",
                        selected
                          ? "border-atelier-accent bg-atelier-accent text-white"
                          : "border-atelier-border text-atelier-body hover:border-atelier-accent/50",
                      )}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col items-start gap-4 border-t border-atelier-border pt-8 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-atelier-accent px-8 py-4 text-base font-semibold text-white shadow-lg transition-opacity hover:opacity-95"
              >
                {m.submit}
                <Icon
                  icon={ArrowRight}
                  size="md"
                  color="inherit"
                  className="text-white"
                />
              </button>
              <Typography
                as="p"
                variant="bodySmall"
                className="text-atelier-body"
              >
                {m.footnote}
              </Typography>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

MatcherSection.displayName = "MatcherSection";

export { MatcherSection };
