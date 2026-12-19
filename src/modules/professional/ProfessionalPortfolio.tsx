"use client";

import * as React from "react";

import { useRouter } from "next/navigation";
import { toast } from "sonner";

import type { ProfessionalCaseStudy } from "@/mocks/professional";
import { ProfessionalHeader } from "@/modules/professional/components/ProfessionalHeader";
import { StudioPortfolioControls } from "@/modules/professional/components/StudioPortfolioControls";
import { StudioPortfolioKpiStrip } from "@/modules/professional/components/StudioPortfolioKpiStrip";
import { StudioPortfolioTable } from "@/modules/professional/components/StudioPortfolioTable";
import { useProfessional } from "@/modules/professional/ProfessionalProvider";
import type {
  ProfessionalPortfolioFilter,
  ProfessionalPortfolioSort,
} from "@/modules/professional/types";
import {
  PROFESSIONAL_PAGE_COPY,
  PROFESSIONAL_TOAST_COPY,
} from "@/modules/professional/constants";

function sortPortfolioProjects(
  caseStudies: ProfessionalCaseStudy[],
  sort: ProfessionalPortfolioSort,
) {
  return caseStudies.toSorted((left, right) => {
    if (sort === "updated") {
      return right.updatedAt.localeCompare(left.updatedAt);
    }
    if (sort === "budget") {
      return right.budgetValue - left.budgetValue;
    }
    if (left.status !== right.status) {
      return left.status === "published" ? -1 : 1;
    }
    return right.briefMatches - left.briefMatches;
  });
}

function ProfessionalPortfolio() {
  const router = useRouter();
  const { caseStudies, searchQuery, toggleCaseStudyStatus, deleteCaseStudy } =
    useProfessional();
  const [filter, setFilter] =
    React.useState<ProfessionalPortfolioFilter>("all");
  const [sort, setSort] = React.useState<ProfessionalPortfolioSort>("matches");

  const publishedCount = caseStudies.filter(
    (caseStudy) => caseStudy.status === "published",
  ).length;
  const draftCount = caseStudies.filter(
    (caseStudy) => caseStudy.status === "draft",
  ).length;
  const totalMatches = caseStudies
    .filter((caseStudy) => caseStudy.status === "published")
    .reduce((sum, caseStudy) => sum + caseStudy.briefMatches, 0);

  const visibleCaseStudies = React.useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const filtered = caseStudies.filter((caseStudy) => {
      const matchesFilter = filter === "all" || caseStudy.status === filter;
      const matchesSearch =
        !query ||
        caseStudy.title.toLowerCase().includes(query) ||
        caseStudy.scopeLabel.toLowerCase().includes(query) ||
        caseStudy.areaLabel.toLowerCase().includes(query) ||
        caseStudy.budgetLabel.toLowerCase().includes(query);
      return matchesFilter && matchesSearch;
    });
    return sortPortfolioProjects(filtered, sort);
  }, [caseStudies, filter, searchQuery, sort]);

  function openEditor(caseStudy: ProfessionalCaseStudy) {
    router.push(`/professional/profile/${caseStudy.id}`);
  }

  return (
    <>
      <ProfessionalHeader
        title={PROFESSIONAL_PAGE_COPY.portfolio.title}
        subtitle={PROFESSIONAL_PAGE_COPY.portfolio.subtitle}
        searchLabel={PROFESSIONAL_PAGE_COPY.portfolio.searchLabel}
        searchPlaceholder={PROFESSIONAL_PAGE_COPY.portfolio.searchPlaceholder}
      />
      <main className="flex flex-1 flex-col gap-5">
        <StudioPortfolioKpiStrip
          publishedCount={publishedCount}
          draftCount={draftCount}
          totalMatches={totalMatches}
        />
        <StudioPortfolioControls
          filter={filter}
          sort={sort}
          counts={{
            all: caseStudies.length,
            published: publishedCount,
            draft: draftCount,
          }}
          onFilterChange={setFilter}
          onSortChange={setSort}
          onUpload={() => router.push("/professional/profile/upload")}
        />
        <StudioPortfolioTable
          caseStudies={visibleCaseStudies}
          onEdit={openEditor}
          onToggleStatus={(caseStudyId) => {
            toggleCaseStudyStatus(caseStudyId);
            toast.success(PROFESSIONAL_TOAST_COPY.portfolioVisibilityUpdated);
          }}
          onDelete={(caseStudyId) => {
            deleteCaseStudy(caseStudyId);
            toast.success(PROFESSIONAL_TOAST_COPY.portfolioDeleted);
          }}
        />
      </main>
    </>
  );
}

ProfessionalPortfolio.displayName = "ProfessionalPortfolio";

export default ProfessionalPortfolio;
