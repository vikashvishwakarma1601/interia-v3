"use client";

import * as React from "react";

import { toast } from "sonner";

import type { ProfessionalLead } from "@/mocks/professional";
import { ProfessionalHeader } from "@/modules/professional/components/ProfessionalHeader";
import { ProfessionalModal } from "@/modules/professional/components/ProfessionalModal";
import { StudioBriefCard } from "@/modules/professional/components/StudioBriefCard";
import { StudioBriefFilterBar } from "@/modules/professional/components/StudioBriefFilterBar";
import { StudioProposalForm } from "@/modules/professional/components/StudioProposalForm";
import { useProfessional } from "@/modules/professional/ProfessionalProvider";
import type { ProfessionalBriefFilter } from "@/modules/professional/types";
import {
  PROFESSIONAL_DEFAULT_PROPOSAL_BRIEF,
  PROFESSIONAL_MODAL_COPY,
  PROFESSIONAL_PAGE_COPY,
  PROFESSIONAL_PROPOSAL_FORM_COPY,
  PROFESSIONAL_TOAST_COPY,
} from "@/modules/professional/constants";

function ProfessionalLeads() {
  const { leads, searchQuery, submitProposal } = useProfessional();
  const [filter, setFilter] = React.useState<ProfessionalBriefFilter>("all");
  const [proposalLead, setProposalLead] =
    React.useState<ProfessionalLead | null>(null);
  const [brief, setBrief] = React.useState(PROFESSIONAL_DEFAULT_PROPOSAL_BRIEF);
  const [fee, setFee] = React.useState("");
  const [timeline, setTimeline] = React.useState("");

  const counts = React.useMemo(
    () => ({
      all: leads.length,
      "needs-quote": leads.filter((lead) => lead.pipeline === "needs-quote")
        .length,
      "awaiting-unlock": leads.filter(
        (lead) => lead.pipeline === "awaiting-unlock",
      ).length,
      unlocked: leads.filter((lead) => lead.pipeline === "unlocked").length,
    }),
    [leads],
  );

  const filtered = React.useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return leads.filter((lead) => {
      const matchesFilter = filter === "all" || lead.pipeline === filter;
      const matchesSearch =
        !query ||
        lead.title.toLowerCase().includes(query) ||
        lead.client.toLowerCase().includes(query) ||
        lead.briefCode.toLowerCase().includes(query) ||
        lead.scopeLine.toLowerCase().includes(query);
      return matchesFilter && matchesSearch && lead.status !== "declined";
    });
  }, [filter, leads, searchQuery]);

  function openProposal(lead?: ProfessionalLead) {
    const nextLead =
      lead ??
      leads.find(
        (item) => item.title === PROFESSIONAL_DEFAULT_PROPOSAL_BRIEF,
      ) ??
      leads[0] ??
      null;
    setProposalLead(nextLead);
    setBrief(nextLead?.title ?? PROFESSIONAL_DEFAULT_PROPOSAL_BRIEF);
    setFee("");
    setTimeline(
      nextLead?.pipeline === "awaiting-unlock" ? nextLead.timeline : "",
    );
  }

  return (
    <>
      <ProfessionalHeader
        title={PROFESSIONAL_PAGE_COPY.leads.title}
        subtitle={PROFESSIONAL_PAGE_COPY.leads.subtitle}
      />
      <main className="flex flex-1 flex-col gap-5">
        <StudioBriefFilterBar
          value={filter}
          counts={counts}
          onChange={setFilter}
          onDraftProposal={() => openProposal()}
        />

        <section
          id="brief-cards"
          aria-label={PROFESSIONAL_PAGE_COPY.leads.listAriaLabel}
          className="grid grid-cols-1 gap-4"
        >
          {filtered.map((lead) => (
            <StudioBriefCard
              key={lead.id}
              lead={lead}
              onSubmitProposal={openProposal}
              onEditQuote={openProposal}
            />
          ))}
        </section>
      </main>

      <ProfessionalModal
        open={proposalLead != null}
        title={PROFESSIONAL_MODAL_COPY.proposalTitle}
        titleId="proposal-modal-title"
        eyebrow={PROFESSIONAL_MODAL_COPY.proposalEyebrow}
        onClose={() => setProposalLead(null)}
      >
        <StudioProposalForm
          brief={brief}
          fee={fee}
          timeline={timeline}
          feePlaceholder={PROFESSIONAL_PROPOSAL_FORM_COPY.leadsFeePlaceholder}
          onBriefChange={setBrief}
          onFeeChange={setFee}
          onTimelineChange={setTimeline}
          onCancel={() => setProposalLead(null)}
          onSubmit={() => {
            const matchedLead =
              leads.find((lead) => lead.title === brief.trim()) ?? proposalLead;
            if (!matchedLead) {
              toast.error(PROFESSIONAL_TOAST_COPY.proposalMissingBrief);
              return;
            }
            const sent = submitProposal(matchedLead.id, {
              fee,
              timeline,
              note: matchedLead.scopeLine,
            });
            if (!sent) {
              toast.error(PROFESSIONAL_TOAST_COPY.proposalMissingFee);
              return;
            }
            setProposalLead(null);
            toast.success(PROFESSIONAL_TOAST_COPY.proposalSent);
          }}
        />
      </ProfessionalModal>
    </>
  );
}

ProfessionalLeads.displayName = "ProfessionalLeads";

export default ProfessionalLeads;
