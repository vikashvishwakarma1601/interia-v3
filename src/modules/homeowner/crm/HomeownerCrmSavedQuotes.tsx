"use client";

import * as React from "react";

import { BookmarkSimple, MagnifyingGlass } from "@/icons/phosphor";
import { toast } from "sonner";

import {
  type HomeownerCrmQuote,
  type HomeownerCrmQuoteStatus,
} from "@/mocks/homeowner-crm";
import {
  HOMEOWNER_CRM_QUOTE_FILTERS,
  HOMEOWNER_CRM_QUOTES_PER_PAGE,
} from "@/modules/homeowner/crm/constants";
import { HomeownerCrmCommandBar } from "@/modules/homeowner/crm/components/HomeownerCrmCommandBar";
import { HomeownerCrmFilterPills } from "@/modules/homeowner/crm/components/HomeownerCrmFilterPills";
import { HomeownerCrmModal } from "@/modules/homeowner/crm/components/HomeownerCrmModal";
import { HomeownerCrmPagination } from "@/modules/homeowner/crm/components/HomeownerCrmPagination";
import { HomeownerCrmQuoteForm } from "@/modules/homeowner/crm/components/HomeownerCrmQuoteForm";
import { HomeownerCrmSavedQuoteCard } from "@/modules/homeowner/crm/components/HomeownerCrmSavedQuoteCard";
import { useHomeownerCrm } from "@/modules/homeowner/crm/HomeownerCrmProvider";
import type {
  HomeownerCrmQuoteFilter,
  HomeownerCrmQuoteSort,
} from "@/modules/homeowner/crm/types";

import { Icon } from "@/icons/Icon";
import { Button, Input, Label, Select } from "@/components/ui";

function HomeownerCrmSavedQuotes() {
  const {
    quotes,
    profile,
    createQuote,
    updateQuote,
    duplicateQuote,
    deleteQuote,
  } = useHomeownerCrm();

  const [searchQuery, setSearchQuery] = React.useState("");
  const [filter, setFilter] = React.useState<HomeownerCrmQuoteFilter>("all");
  const [sort, setSort] = React.useState<HomeownerCrmQuoteSort>("recent");
  const [page, setPage] = React.useState(1);

  const [newQuoteOpen, setNewQuoteOpen] = React.useState(false);
  const [editingQuote, setEditingQuote] =
    React.useState<HomeownerCrmQuote | null>(null);
  const [deletingQuote, setDeletingQuote] =
    React.useState<HomeownerCrmQuote | null>(null);

  const [newTitle, setNewTitle] = React.useState("");
  const [newMeta, setNewMeta] = React.useState("");
  const [newDesc, setNewDesc] = React.useState("");

  const [editTitle, setEditTitle] = React.useState("");
  const [editMeta, setEditMeta] = React.useState("");
  const [editDesc, setEditDesc] = React.useState("");
  const [editStatus, setEditStatus] =
    React.useState<HomeownerCrmQuoteStatus>("draft");

  const filteredQuotes = React.useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const next = quotes.filter((quote) => {
      const matchesStage = filter === "all" || quote.status === filter;
      const matchesSearch =
        !query ||
        quote.title.toLowerCase().includes(query) ||
        quote.desc.toLowerCase().includes(query) ||
        quote.tags.join(" ").toLowerCase().includes(query);
      return matchesStage && matchesSearch;
    });

    return next.toSorted((a, b) => {
      if (sort === "proposals") {
        return b.responses.length - a.responses.length;
      }
      if (sort === "budget-high") return b.budgetMax - a.budgetMax;
      return 0;
    });
  }, [filter, quotes, searchQuery, sort]);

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

  function resetFilters() {
    setSearchQuery("");
    setFilter("all");
    setSort("recent");
    setPage(1);
  }

  function openNewQuote() {
    setNewTitle("");
    setNewMeta("");
    setNewDesc("");
    setNewQuoteOpen(true);
  }

  function openEditQuote(quote: HomeownerCrmQuote) {
    setEditingQuote(quote);
    setEditTitle(quote.title);
    setEditMeta(quote.meta);
    setEditDesc(quote.desc);
    setEditStatus(quote.status);
  }

  return (
    <>
      <HomeownerCrmCommandBar
        title={`${profile.name} — Saved Quotes`}
        eyebrow="Project Briefs"
        variant="saved-quotes"
        onNewQuote={openNewQuote}
      />

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-4 py-8 sm:px-6 md:px-10">
        <section
          aria-labelledby="saved-quotes-heading"
          className="flex flex-col gap-5"
        >
          <div className="flex flex-col justify-between gap-3 border-b border-border pb-4 lg:flex-row lg:items-center">
            <div className="flex items-center gap-3">
              <h2
                id="saved-quotes-heading"
                className="font-sans text-lg leading-6 font-semibold tracking-[-0.006em] text-foreground"
              >
                Saved Project Briefs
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
                  type="search"
                  aria-label="Search saved quotes"
                  placeholder="Search briefs or tags..."
                  value={searchQuery}
                  onChange={(event) => {
                    setSearchQuery(event.target.value);
                    setPage(1);
                  }}
                  className="w-44 border-0 bg-transparent p-0 font-sans text-[13px] leading-[18px] text-foreground outline-none placeholder:text-muted-foreground sm:w-52"
                />
              </Label>

              <Select
                aria-label="Sort saved quotes"
                value={sort}
                onValueChange={(value) => {
                  setSort(value as HomeownerCrmQuoteSort);
                  setPage(1);
                }}
                options={[
                  { value: "recent", label: "Recent" },
                  { value: "proposals", label: "Most Proposals" },
                  { value: "budget-high", label: "Budget High–Low" },
                ]}
                triggerClassName="h-auto min-h-0 rounded-full border border-border bg-muted py-1.5 pr-7 pl-3.5 font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] text-foreground uppercase hover:bg-muted focus:border-primary"
              />
            </div>
          </div>

          <HomeownerCrmFilterPills
            label="Filter saved quotes by stage"
            value={filter}
            options={[...HOMEOWNER_CRM_QUOTE_FILTERS]}
            onChange={(next) => {
              setFilter(next);
              setPage(1);
            }}
          />

          {filteredQuotes.length === 0 ? (
            <div className="flex flex-col items-center gap-2.5 py-12 text-center">
              <Icon
                icon={BookmarkSimple}
                size="lg"
                className="text-muted-foreground"
              />
              <h3 className="font-sans text-[15px] leading-5 font-semibold tracking-[0.01em] text-foreground">
                No saved quotes match your filter
              </h3>
              <p className="max-w-sm font-sans text-[13px] leading-[18px] text-pretty text-muted-foreground">
                Try clearing your search query or switching back to all project
                stages.
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-1 h-8 border-border px-4 text-[11px]"
                onClick={resetFilters}
              >
                Reset Filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {pageItems.map((quote) => (
                <HomeownerCrmSavedQuoteCard
                  key={quote.id}
                  quote={quote}
                  onEdit={() => openEditQuote(quote)}
                  onDuplicate={() => {
                    duplicateQuote(quote.id);
                    setPage(1);
                    toast.success("Quote duplicated as a draft.");
                  }}
                  onDelete={() => setDeletingQuote(quote)}
                />
              ))}
            </div>
          )}

          {filteredQuotes.length > 0 && totalPages > 1 ? (
            <HomeownerCrmPagination
              page={currentPage}
              totalPages={totalPages}
              pageLabel={`Page ${currentPage} of ${totalPages}`}
              onPrev={() => setPage((current) => Math.max(1, current - 1))}
              onNext={() => setPage((current) => current + 1)}
              className="border-t border-border pt-3"
            />
          ) : null}
        </section>
      </main>

      <HomeownerCrmModal
        open={newQuoteOpen}
        title="Create Saved Quote"
        titleId="new-quote-title"
        onClose={() => setNewQuoteOpen(false)}
      >
        <HomeownerCrmQuoteForm
          title={newTitle}
          meta={newMeta}
          desc={newDesc}
          submitLabel="Save Quote"
          titlePlaceholder="e.g., Gràcia Loft Remodel"
          metaPlaceholder="e.g., ₹35,000 – ₹50,000 · 8 Weeks"
          onTitleChange={setNewTitle}
          onMetaChange={setNewMeta}
          onDescChange={setNewDesc}
          onCancel={() => setNewQuoteOpen(false)}
          onSubmit={() => {
            if (!newTitle.trim() || !newMeta.trim()) return;
            createQuote({ title: newTitle, meta: newMeta, desc: newDesc });
            setNewQuoteOpen(false);
            setPage(1);
            toast.success("Quote saved.");
          }}
        />
      </HomeownerCrmModal>

      <HomeownerCrmModal
        open={editingQuote != null}
        title="Edit Saved Quote"
        titleId="edit-quote-title"
        onClose={() => setEditingQuote(null)}
      >
        <HomeownerCrmQuoteForm
          title={editTitle}
          meta={editMeta}
          desc={editDesc}
          status={editStatus}
          submitLabel="Update Quote"
          onTitleChange={setEditTitle}
          onMetaChange={setEditMeta}
          onDescChange={setEditDesc}
          onStatusChange={setEditStatus}
          onCancel={() => setEditingQuote(null)}
          onSubmit={() => {
            if (!editingQuote || !editTitle.trim() || !editMeta.trim()) return;
            updateQuote(editingQuote.id, {
              title: editTitle,
              meta: editMeta,
              desc: editDesc,
              status: editStatus,
            });
            setEditingQuote(null);
            toast.success("Quote updated.");
          }}
        />
      </HomeownerCrmModal>

      <HomeownerCrmModal
        open={deletingQuote != null}
        title="Delete Saved Quote?"
        titleId="delete-quote-title"
        onClose={() => setDeletingQuote(null)}
        className="max-w-md"
      >
        <p className="font-sans text-[13px] leading-[18px] text-pretty text-muted-foreground">
          {deletingQuote
            ? `Removing “${deletingQuote.title}” will archive its brief and detach studio proposals from your active list.`
            : "Removing this saved quote will archive its brief and detach studio proposals from your active list."}
        </p>
        <div className="flex items-center justify-end gap-3 pt-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setDeletingQuote(null)}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            size="sm"
            onClick={() => {
              if (!deletingQuote) return;
              deleteQuote(deletingQuote.id);
              setDeletingQuote(null);
              toast.success("Quote deleted.");
            }}
          >
            Delete
          </Button>
        </div>
      </HomeownerCrmModal>
    </>
  );
}

HomeownerCrmSavedQuotes.displayName = "HomeownerCrmSavedQuotes";

export default HomeownerCrmSavedQuotes;
