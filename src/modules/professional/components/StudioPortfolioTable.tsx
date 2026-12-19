"use client";

import type { ProfessionalCaseStudy } from "@/mocks/professional";
import { cn } from "@/lib/utils";
import { StudioCard } from "@/modules/professional/components/StudioCard";
import { StudioMaterialIcon } from "@/icons/StudioMaterialIcon";
import { StudioPortfolioPhoto } from "@/modules/professional/components/StudioPortfolioPhoto";
import {
  formatProfessionalPortfolioMatches,
  formatProfessionalPortfolioRowMeta,
} from "@/modules/professional/lib/formatProfessional";
import {
  PROFESSIONAL_PORTFOLIO_TABLE_COPY,
  PROFESSIONAL_SECTION_COPY,
} from "@/modules/professional/constants";
import { Button } from "@/components/ui";

interface StudioPortfolioTableProps {
  caseStudies: ProfessionalCaseStudy[];
  onEdit: (caseStudy: ProfessionalCaseStudy) => void;
  onToggleStatus: (caseStudyId: string) => void;
  onDelete: (caseStudyId: string) => void;
}

function StudioPortfolioTable({
  caseStudies,
  onEdit,
  onToggleStatus,
  onDelete,
}: StudioPortfolioTableProps) {
  return (
    <StudioCard as="section" className="flex flex-col gap-4 p-5 md:p-6">
      {caseStudies.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left tabular-nums">
            <thead>
              <tr className="border-b border-outline-variant/70 font-sans text-xs leading-4 font-medium tracking-[0.2px] text-muted-foreground">
                <th className="py-3 pr-4 font-medium">
                  {PROFESSIONAL_PORTFOLIO_TABLE_COPY.project}
                </th>
                <th className="px-4 py-3 font-medium">
                  {PROFESSIONAL_PORTFOLIO_TABLE_COPY.scope}
                </th>
                <th className="px-4 py-3 font-medium">
                  {PROFESSIONAL_PORTFOLIO_TABLE_COPY.budget}
                </th>
                <th className="px-4 py-3 font-medium">
                  {PROFESSIONAL_PORTFOLIO_TABLE_COPY.matches}
                </th>
                <th className="px-4 py-3 font-medium">
                  {PROFESSIONAL_PORTFOLIO_TABLE_COPY.status}
                </th>
                <th className="py-3 pl-4 text-right font-medium">
                  {PROFESSIONAL_PORTFOLIO_TABLE_COPY.actions}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/60 font-sans text-sm leading-5">
              {caseStudies.map((caseStudy) => {
                const published = caseStudy.status === "published";
                return (
                  <tr key={caseStudy.id}>
                    <td className="py-4 pr-4">
                      <Button
                        variant="plain"
                        type="button"
                        onClick={() => onEdit(caseStudy)}
                        className="flex min-w-0 items-center gap-3 text-left"
                      >
                        <div className="relative h-11 w-14 shrink-0 overflow-hidden rounded-xl bg-surface-container">
                          <StudioPortfolioPhoto
                            src={caseStudy.imageSrc}
                            alt={caseStudy.title}
                            sizes="56px"
                          />
                        </div>
                        <div className="flex min-w-0 flex-col">
                          <span className="truncate font-sans text-[15px] leading-5 font-semibold text-foreground">
                            {caseStudy.title}
                          </span>
                          <span className="font-sans text-xs leading-4 text-muted-foreground">
                            {formatProfessionalPortfolioRowMeta(caseStudy)}
                          </span>
                        </div>
                      </Button>
                    </td>
                    <td className="px-4 py-4 text-muted-foreground">
                      {caseStudy.scopeLabel}
                    </td>
                    <td className="px-4 py-4 font-medium text-foreground">
                      {caseStudy.budgetLabel}
                    </td>
                    <td
                      className={cn(
                        "px-4 py-4 font-medium",
                        published ? "text-sage" : "text-muted-foreground",
                      )}
                    >
                      {formatProfessionalPortfolioMatches(caseStudy)}
                    </td>
                    <td className="px-4 py-4">
                      <Button
                        variant="plain"
                        type="button"
                        onClick={() => onToggleStatus(caseStudy.id)}
                        className={cn(
                          "rounded-full px-3 py-1 font-sans text-xs leading-[14px] font-medium tracking-[0.2px]",
                          published
                            ? "bg-trend-up text-on-trend-up"
                            : "bg-sand/50 text-foreground",
                        )}
                      >
                        {published
                          ? PROFESSIONAL_PORTFOLIO_TABLE_COPY.published
                          : PROFESSIONAL_PORTFOLIO_TABLE_COPY.draft}
                      </Button>
                    </td>
                    <td className="py-4 pl-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <Button
                          variant="plain"
                          type="button"
                          onClick={() => onEdit(caseStudy)}
                          className="rounded-full border border-outline-variant px-3 py-1.5 font-sans text-xs leading-[14px] font-medium tracking-[0.2px] text-foreground hover:bg-surface-container-low"
                        >
                          {PROFESSIONAL_PORTFOLIO_TABLE_COPY.edit}
                        </Button>
                        <Button
                          variant="plain"
                          type="button"
                          aria-label={`Delete ${caseStudy.title}`}
                          onClick={() => onDelete(caseStudy.id)}
                          className="inline-flex size-8 items-center justify-center rounded-full border border-outline-variant text-muted-foreground hover:border-destructive/40 hover:text-destructive"
                        >
                          <StudioMaterialIcon
                            name="delete"
                            className="text-[16px]"
                          />
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="py-8 text-center font-sans text-sm leading-5 text-muted-foreground">
          {PROFESSIONAL_SECTION_COPY.portfolioEmpty}
        </p>
      )}
    </StudioCard>
  );
}

StudioPortfolioTable.displayName = "StudioPortfolioTable";

export { StudioPortfolioTable };
