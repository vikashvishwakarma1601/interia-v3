"use client";

import * as React from "react";

import { CheckCircle, XCircle } from "@/icons/lucide";

import { comparisonRows } from "@/modules/howItWorks/constants";

import { Icon } from "@/icons/Icon";
import { Typography } from "@/components/ui";

function ComparisonSection() {
  return (
    <section
      id="how-it-works-comparison"
      className="mx-auto w-full max-w-7xl scroll-mt-28 px-4 py-16 sm:px-6 lg:px-8 xl:px-20"
      aria-labelledby="comparison-heading"
    >
      <div className="mx-auto flex max-w-3xl flex-col gap-3 text-center">
        <Typography
          id="comparison-heading"
          as="h2"
          variant="headline2"
          className="font-normal text-foreground md:text-3xl md:leading-9"
        >
          Why Interia?
        </Typography>
        <Typography
          variant="body"
          color="muted"
          className="font-normal text-muted-foreground"
        >
          See how we compare to traditional freelance methods.
        </Typography>
      </div>

      <div className="mt-12 overflow-x-auto rounded-xl border border-primary/10">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-primary/10 bg-background">
              <th className="p-6 font-semibold text-foreground" scope="col">
                Feature
              </th>
              <th className="p-6 font-semibold text-primary" scope="col">
                Interia platform
              </th>
              <th
                className="p-6 font-semibold text-muted-foreground"
                scope="col"
              >
                Traditional freelancing
              </th>
            </tr>
          </thead>
          <tbody>
            {comparisonRows.map((row) => (
              <tr
                key={row.feature}
                className="border-b border-primary/10 last:border-b-0"
              >
                <th className="p-6 font-normal text-foreground" scope="row">
                  {row.feature}
                </th>
                <td className="p-6">
                  <span className="flex items-center gap-2 text-foreground">
                    <Icon
                      icon={CheckCircle}
                      iconVariant="lucide"
                      size="md"
                      color="success"
                      className="fill-success text-success"
                    />
                    {row.interia}
                  </span>
                </td>
                <td className="p-6">
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <Icon
                      icon={XCircle}
                      iconVariant="lucide"
                      size="md"
                      color="inherit"
                      className="text-muted-foreground"
                    />
                    {row.traditional}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

ComparisonSection.displayName = "ComparisonSection";

export { ComparisonSection };
