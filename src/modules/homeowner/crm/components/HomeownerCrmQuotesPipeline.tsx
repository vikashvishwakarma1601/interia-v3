"use client";

import * as React from "react";

import {
  FolderSimple,
  MagnifyingGlass,
  PencilSimple,
  Trash,
} from "@/icons/phosphor";

import { cn } from "@/lib/utils";
import { type HomeownerCrmQuote } from "@/mocks/homeowner-crm";
import {
  HOMEOWNER_CRM_PIPELINE_FILTERS,
  HOMEOWNER_CRM_QUOTES_PER_PAGE,
} from "@/modules/homeowner/crm/constants";
import { HomeownerCrmFilterPills } from "@/modules/homeowner/crm/components/HomeownerCrmFilterPills";
import { HomeownerCrmPagination } from "@/modules/homeowner/crm/components/HomeownerCrmPagination";
import { useHomeownerCrm } from "@/modules/homeowner/crm/HomeownerCrmProvider";
import { formatHomeownerCrmResponseCount } from "@/modules/homeowner/crm/lib/formatHomeownerCrm";
import type { HomeownerCrmQuoteFilter } from "@/modules/homeowner/crm/types";

import { Icon } from "@/icons/Icon";
import { Button, Input, Label } from "@/components/ui";

interface HomeownerCrmQuotesPipelineProps {
  onEditQuote: (quote: HomeownerCrmQuote) => void;
  onDeleteQuote: (quote: HomeownerCrmQuote) => void;
}

function HomeownerCrmQuotesPipeline({
  onEditQuote,
  onDeleteQuote,
}: HomeownerCrmQuotesPipelineProps) {
  const { quotes, selectedQuoteId, setSelectedQuoteId } = useHomeownerCrm();
  const [searchQuery, setSearchQuery] = React.useState("");
  const [filter, setFilter] = React.useState<HomeownerCrmQuoteFilter>("all");
  const [page, setPage] = React.useState(1);

  const filteredQuotes = React.useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return quotes.filter((quote) => {
      const matchesSearch =
        !query ||
        quote.title.toLowerCase().includes(query) ||
        quote.desc.toLowerCase().includes(query);
      const matchesFilter = filter === "all" || quote.status === filter;
      return matchesSearch && matchesFilter;
    });
  }, [filter, quotes, searchQuery]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredQuotes.length / HOMEOWNER_CRM_QUOTES_PER_PAGE),
  );
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * HOMEOWNER_CRM_QUOTES_PER_PAGE;
  const pageItems = filteredQuotes.slice(
    start,
    start + HOMEOWNER_CRM_QUOTES_PER_PAGE,
  );

  return (
    <section
      id="pipeline-table"
      aria-labelledby="pipeline-heading"
      className="flex flex-col gap-5 border-b border-border pb-10"
    >
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
        <div className="flex items-center gap-3">
          <h2
            id="pipeline-heading"
            className="font-sans text-lg leading-6 font-semibold tracking-[-0.006em] text-foreground"
          >
            Saved Quotes Pipeline
          </h2>
          <span className="font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] text-muted-foreground tabular-nums">
            {filteredQuotes.length === 0
              ? "0"
              : `${start + 1}–${start + pageItems.length} of ${filteredQuotes.length}`}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Label className="flex items-center rounded-full border border-border bg-muted px-3.5 py-1.5 focus-within:border-primary">
            <Icon
              icon={MagnifyingGlass}
              size="sm"
              className="mr-1.5 text-muted-foreground"
            />
            <Input
              appearance="plain"
              id="quote-search-input"
              type="search"
              aria-label="Search quotes"
              placeholder="Filter quotes..."
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value);
                setPage(1);
              }}
              className="w-40 border-0 bg-transparent p-0 font-sans text-[13px] leading-[18px] text-foreground outline-none placeholder:text-muted-foreground sm:w-48"
            />
          </Label>

          <HomeownerCrmFilterPills
            label="Filter quotes by stage"
            value={filter}
            options={[...HOMEOWNER_CRM_PIPELINE_FILTERS]}
            onChange={(next) => {
              setFilter(next);
              setPage(1);
            }}
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-[20px] border border-border bg-card shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b border-border bg-card text-muted-foreground">
                <th className="px-5 py-3 font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] uppercase">
                  Project Brief
                </th>
                <th className="px-4 py-3 font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] uppercase">
                  Stage
                </th>
                <th className="px-4 py-3 font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] uppercase">
                  Budget & Timeline
                </th>
                <th className="px-4 py-3 font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] uppercase">
                  Proposals
                </th>
                <th className="px-5 py-3 text-right font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {pageItems.map((quote) => {
                const selected = quote.id === selectedQuoteId;
                return (
                  <tr
                    key={quote.id}
                    className={cn(
                      "cursor-pointer transition-colors duration-150",
                      selected ? "bg-muted" : "hover:bg-muted/60",
                    )}
                    onClick={() => setSelectedQuoteId(quote.id)}
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={cn(
                            "size-2 shrink-0 rounded-full",
                            selected ? "bg-primary" : "bg-border",
                          )}
                        />
                        <div className="flex flex-col">
                          <span className="font-sans text-[15px] leading-5 font-semibold tracking-[0.01em] text-foreground">
                            {quote.title}
                          </span>
                          <span className="line-clamp-1 font-sans text-[13px] leading-[18px] text-muted-foreground">
                            {quote.desc}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      {quote.status === "active" ? (
                        <span className="inline-flex items-center rounded-full bg-sky-50 px-2.5 py-0.5 font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] text-sky-800 uppercase">
                          Reviewing
                        </span>
                      ) : (
                        <span className="inline-flex items-center rounded-full bg-muted px-2.5 py-0.5 font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] text-muted-foreground uppercase">
                          {quote.status === "archived" ? "Archived" : "Draft"}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3.5 font-sans text-[13px] leading-[18px] whitespace-nowrap text-muted-foreground tabular-nums">
                      {quote.meta}
                    </td>
                    <td className="px-4 py-3.5 font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] whitespace-nowrap text-foreground tabular-nums">
                      {formatHomeownerCrmResponseCount(quote.responses.length)}
                    </td>
                    <td className="px-5 py-3.5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        <Button
                          variant="plain"
                          type="button"
                          aria-label="Edit quote"
                          className="inline-flex size-8 items-center justify-center rounded-full bg-muted text-foreground hover:bg-accent"
                          onClick={(event) => {
                            event.stopPropagation();
                            onEditQuote(quote);
                          }}
                        >
                          <Icon
                            icon={PencilSimple}
                            size="sm"
                            className="text-foreground"
                          />
                        </Button>
                        <Button
                          variant="plain"
                          type="button"
                          aria-label="Delete quote"
                          className="inline-flex size-8 items-center justify-center rounded-full bg-muted text-destructive hover:bg-accent"
                          onClick={(event) => {
                            event.stopPropagation();
                            onDeleteQuote(quote);
                          }}
                        >
                          <Icon
                            icon={Trash}
                            size="sm"
                            className="text-destructive"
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

        {filteredQuotes.length === 0 ? (
          <div className="flex flex-col items-center gap-2 py-10 text-center">
            <Icon
              icon={FolderSimple}
              size="lg"
              className="text-muted-foreground"
            />
            <p className="font-sans text-[13px] leading-[18px] text-muted-foreground">
              No project quotes match your filter.
            </p>
          </div>
        ) : null}

        {filteredQuotes.length > 0 && totalPages > 1 ? (
          <HomeownerCrmPagination
            page={currentPage}
            totalPages={totalPages}
            pageLabel={`Page ${currentPage} of ${totalPages}`}
            onPrev={() => setPage((current) => Math.max(1, current - 1))}
            onNext={() => setPage((current) => current + 1)}
            className="border-t border-border bg-card px-5 py-3"
          />
        ) : null}
      </div>
    </section>
  );
}

HomeownerCrmQuotesPipeline.displayName = "HomeownerCrmQuotesPipeline";

export { HomeownerCrmQuotesPipeline };
