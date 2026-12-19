"use client";

import * as React from "react";

import {
  PROFESSIONAL_CLIENT_KPIS,
  PROFESSIONAL_INITIAL_COMMISSIONS,
} from "@/mocks/professional";
import { ProfessionalHeader } from "@/modules/professional/components/ProfessionalHeader";
import { StudioClientCommissionRow } from "@/modules/professional/components/StudioClientCommissionRow";
import { StudioClientKpiCard } from "@/modules/professional/components/StudioClientKpiCard";
import { StudioClientPhaseFilter } from "@/modules/professional/components/StudioClientPhaseFilter";
import { useProfessional } from "@/modules/professional/ProfessionalProvider";
import type { ProfessionalCommissionFilter } from "@/modules/professional/types";
import { PROFESSIONAL_PAGE_COPY } from "@/modules/professional/constants";

function ProfessionalProjects() {
  const { searchQuery } = useProfessional();
  const [phase, setPhase] = React.useState<ProfessionalCommissionFilter>("all");

  const items = React.useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PROFESSIONAL_INITIAL_COMMISSIONS.filter((item) => {
      const matchesPhase = phase === "all" || item.phase === phase;
      const matchesSearch =
        !query ||
        item.client.toLowerCase().includes(query) ||
        item.project.toLowerCase().includes(query) ||
        item.milestone.toLowerCase().includes(query) ||
        item.nextStep.toLowerCase().includes(query) ||
        item.feeValue.toLowerCase().includes(query) ||
        item.statusLabel.toLowerCase().includes(query);
      return matchesPhase && matchesSearch;
    });
  }, [phase, searchQuery]);

  return (
    <>
      <ProfessionalHeader
        title={PROFESSIONAL_PAGE_COPY.projects.title}
        subtitle={PROFESSIONAL_PAGE_COPY.projects.subtitle}
        searchLabel={PROFESSIONAL_PAGE_COPY.projects.searchLabel}
      />
      <main className="flex flex-1 flex-col gap-5">
        <section
          aria-label={PROFESSIONAL_PAGE_COPY.projects.summaryAriaLabel}
          className="grid grid-cols-1 gap-4 tabular-nums md:grid-cols-3"
        >
          {PROFESSIONAL_CLIENT_KPIS.map((metric) => (
            <StudioClientKpiCard
              key={metric.id}
              label={metric.label}
              value={metric.value}
              badge={metric.badge}
              badgeClass={metric.badgeClass}
            />
          ))}
        </section>

        <section className="flex flex-col gap-4 rounded-2xl border border-outline-variant/60 bg-card p-5 md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-sans text-[17px] leading-[22px] font-semibold tracking-[-0.1px] text-foreground">
              {PROFESSIONAL_PAGE_COPY.projects.commissionsHeading}
            </h2>
            <StudioClientPhaseFilter value={phase} onChange={setPhase} />
          </div>

          <div
            id="client-rows"
            className="flex flex-col divide-y divide-outline-variant/70 tabular-nums"
          >
            {items.length > 0 ? (
              items.map((item) => (
                <StudioClientCommissionRow key={item.id} item={item} />
              ))
            ) : (
              <p className="py-6 font-sans text-sm leading-5 text-muted-foreground">
                {PROFESSIONAL_PAGE_COPY.projects.empty}
              </p>
            )}
          </div>
        </section>
      </main>
    </>
  );
}

ProfessionalProjects.displayName = "ProfessionalProjects";

export default ProfessionalProjects;
