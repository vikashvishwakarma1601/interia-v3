"use client";

import * as React from "react";

import { toast } from "sonner";

import { ProfessionalActivityList } from "@/modules/professional/components/ProfessionalActivityList";
import { ProfessionalCreditsCard } from "@/modules/professional/components/ProfessionalCreditsCard";
import { ProfessionalHeader } from "@/modules/professional/components/ProfessionalHeader";
import { ProfessionalKpiStrip } from "@/modules/professional/components/ProfessionalKpiStrip";
import { ProfessionalModal } from "@/modules/professional/components/ProfessionalModal";
import { ProfessionalPipelineChart } from "@/modules/professional/components/ProfessionalPipelineChart";
import { ProfessionalRequestList } from "@/modules/professional/components/ProfessionalRequestList";
import { ProfessionalWorkMixChart } from "@/modules/professional/components/ProfessionalWorkMixChart";
import { StudioProposalForm } from "@/modules/professional/components/StudioProposalForm";
import {
  PROFESSIONAL_DEFAULT_PROPOSAL_BRIEF,
  PROFESSIONAL_DEFAULT_PROPOSALS_SENT,
  PROFESSIONAL_MODAL_COPY,
  PROFESSIONAL_PAGE_COPY,
  PROFESSIONAL_TOAST_COPY,
} from "@/modules/professional/constants";

function ProfessionalDashboard() {
  const [proposalOpen, setProposalOpen] = React.useState(false);
  const [proposalsSent, setProposalsSent] = React.useState(
    PROFESSIONAL_DEFAULT_PROPOSALS_SENT,
  );
  const [brief, setBrief] = React.useState(PROFESSIONAL_DEFAULT_PROPOSAL_BRIEF);
  const [fee, setFee] = React.useState("");
  const [timeline, setTimeline] = React.useState("");
  const [scope, setScope] = React.useState("");

  return (
    <>
      <ProfessionalHeader />
      <main className="flex flex-1 flex-col gap-5">
        <ProfessionalCreditsCard />
        <ProfessionalKpiStrip proposalsSent={proposalsSent} />
        <section
          id="analytics-section"
          aria-label={PROFESSIONAL_PAGE_COPY.dashboard.analyticsAriaLabel}
          className="grid grid-cols-1 gap-4 lg:grid-cols-12"
        >
          <ProfessionalPipelineChart />
          <ProfessionalWorkMixChart />
        </section>
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <ProfessionalActivityList
            onSubmitQuote={() => setProposalOpen(true)}
          />
          <ProfessionalRequestList />
        </section>
      </main>

      <ProfessionalModal
        open={proposalOpen}
        title={PROFESSIONAL_MODAL_COPY.proposalTitle}
        titleId="proposal-modal-title"
        eyebrow={PROFESSIONAL_MODAL_COPY.proposalEyebrow}
        onClose={() => setProposalOpen(false)}
      >
        <StudioProposalForm
          brief={brief}
          fee={fee}
          timeline={timeline}
          scope={scope}
          onBriefChange={setBrief}
          onFeeChange={setFee}
          onTimelineChange={setTimeline}
          onScopeChange={setScope}
          onCancel={() => setProposalOpen(false)}
          onSubmit={() => {
            if (!brief.trim() || !fee.trim() || !timeline.trim()) {
              toast.error(PROFESSIONAL_TOAST_COPY.proposalMissingFields);
              return;
            }
            setProposalsSent((current) => current + 1);
            setProposalOpen(false);
            setFee("");
            setTimeline("");
            setScope("");
            toast.success(PROFESSIONAL_TOAST_COPY.proposalSent);
          }}
        />
      </ProfessionalModal>
    </>
  );
}

ProfessionalDashboard.displayName = "ProfessionalDashboard";

export default ProfessionalDashboard;
