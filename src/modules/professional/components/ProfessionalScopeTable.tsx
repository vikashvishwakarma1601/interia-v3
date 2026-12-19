"use client";

import { PROFESSIONAL_ANALYTICS_SCOPE_ROWS } from "@/mocks/professional";
import { cn } from "@/lib/utils";
import { StudioCard } from "@/modules/professional/components/StudioCard";
import { StudioSectionHeading } from "@/modules/professional/components/StudioSectionHeading";
import { useProfessional } from "@/modules/professional/ProfessionalProvider";
import {
  PROFESSIONAL_SCOPE_TABLE_COPY,
  PROFESSIONAL_SECTION_COPY,
} from "@/modules/professional/constants";

function ProfessionalScopeTable() {
  const { searchQuery } = useProfessional();
  const query = searchQuery.trim().toLowerCase();
  const rows = PROFESSIONAL_ANALYTICS_SCOPE_ROWS.filter((row) => {
    if (!query) return true;
    return (
      row.scope.toLowerCase().includes(query) ||
      row.unlockRate.toLowerCase().includes(query) ||
      row.contractedValue.toLowerCase().includes(query)
    );
  });

  return (
    <StudioCard as="section" className="flex flex-col gap-4 p-5 md:p-6">
      <StudioSectionHeading title={PROFESSIONAL_SECTION_COPY.scopeTable} />
      {rows.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left tabular-nums">
            <thead>
              <tr className="border-b border-outline-variant/70 font-sans text-xs leading-4 font-medium tracking-[0.2px] text-muted-foreground">
                <th className="py-3 pr-4 font-medium">
                  {PROFESSIONAL_SCOPE_TABLE_COPY.scope}
                </th>
                <th className="px-4 py-3 font-medium">
                  {PROFESSIONAL_SCOPE_TABLE_COPY.quotesSent}
                </th>
                <th className="px-4 py-3 font-medium">
                  {PROFESSIONAL_SCOPE_TABLE_COPY.clientUnlocks}
                </th>
                <th className="px-4 py-3 font-medium">
                  {PROFESSIONAL_SCOPE_TABLE_COPY.unlockRate}
                </th>
                <th className="py-3 pl-4 text-right font-medium">
                  {PROFESSIONAL_SCOPE_TABLE_COPY.contractedValue}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/60 font-sans text-sm leading-5">
              {rows.map((row) => (
                <tr key={row.id}>
                  <td className="py-3.5 pr-4 font-medium text-foreground">
                    {row.scope}
                  </td>
                  <td className="px-4 py-3.5 text-muted-foreground">
                    {row.quotesSent}
                  </td>
                  <td className="px-4 py-3.5 text-muted-foreground">
                    {row.clientUnlocks}
                  </td>
                  <td
                    className={cn(
                      "px-4 py-3.5",
                      row.highlightRate
                        ? "font-medium text-sage"
                        : "text-muted-foreground",
                    )}
                  >
                    {row.unlockRate}
                  </td>
                  <td className="py-3.5 pl-4 text-right font-medium text-foreground">
                    {row.contractedValue}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="py-6 text-center font-sans text-sm leading-5 text-muted-foreground">
          {PROFESSIONAL_SECTION_COPY.scopeEmpty}
        </p>
      )}
    </StudioCard>
  );
}

ProfessionalScopeTable.displayName = "ProfessionalScopeTable";

export { ProfessionalScopeTable };
