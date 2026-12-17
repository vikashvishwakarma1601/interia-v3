"use client";

import * as React from "react";

import { MapPin } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";
import {
  HOMEPAGE_MATCHER,
  HOMEPAGE_SECTION_IDS,
} from "@/modules/homepage/data/HomepageConstants";

import { Icon } from "@/components/shared/icon/icon";
import { SplitLink } from "@/components/shared/split-link/SplitLink";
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
      className="scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="relative mx-auto max-w-[1120px] overflow-hidden rounded-panel border border-border bg-card p-6 shadow-soft sm:p-10 lg:p-16">
        <div className="relative flex flex-col gap-12">
          <div className="flex max-w-3xl flex-col gap-5">
            <Typography as="p" variant="overline" className="text-foreground">
              <span className="inline-flex rounded-full border border-border px-5 py-[9px]">
                {m.eyebrow}
              </span>
            </Typography>
            <Typography
              as="h2"
              variant="headline1"
              className="text-foreground"
            >
              <span>{m.titleLead}</span>
              <span>{m.titleAccent}</span>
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
                <span className="inline-flex rounded-full border border-border px-3 py-1 text-xs font-medium tracking-[0.04em] text-foreground">
                  {m.location.step}
                </span>
                <Typography
                  as="span"
                  variant="bodyBold"
                  className="text-foreground"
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
                  className="bg-background"
                  aria-label={m.location.label}
                />
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex rounded-full border border-border px-3 py-1 text-xs font-medium tracking-[0.04em] text-foreground">
                  {m.aesthetic.step}
                </span>
                <Typography
                  as="span"
                  variant="bodyBold"
                  className="text-foreground"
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
                        "flex flex-col rounded-card border p-5 text-left transition-colors duration-500 ease-decore",
                        selected
                          ? "border-foreground bg-background"
                          : "border-border bg-card hover:border-foreground/40",
                      )}
                    >
                      <Typography
                        as="span"
                        variant="bodyBold"
                        className="text-foreground"
                      >
                        {opt.label}
                      </Typography>
                      <Typography
                        as="span"
                        variant="caption"
                        className="mt-1 text-muted-foreground"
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
                <span className="inline-flex rounded-full border border-border px-3 py-1 text-xs font-medium tracking-[0.04em] text-foreground">
                  {m.budget.step}
                </span>
                <Typography
                  as="span"
                  variant="bodyBold"
                  className="text-foreground"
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
                        "min-h-11 rounded-full border px-5 py-2 text-sm font-medium tracking-[0.04em] transition-colors duration-500 ease-decore",
                        selected
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground",
                      )}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col items-start gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
              <SplitLink type="submit" label={m.submit} />
              <Typography
                as="p"
                variant="bodySmall"
                className="text-muted-foreground"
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
