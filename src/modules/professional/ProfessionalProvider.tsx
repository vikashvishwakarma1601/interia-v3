"use client";

import * as React from "react";

import {
  PROFESSIONAL_CASE_STUDY_IMAGES,
  PROFESSIONAL_FEE_TIERS,
  PROFESSIONAL_INITIAL_ACTIVITY,
  PROFESSIONAL_INITIAL_CASE_STUDIES,
  PROFESSIONAL_CREDITS_EXPIRES_AT,
  PROFESSIONAL_INITIAL_CREDITS,
  PROFESSIONAL_INITIAL_LEADS,
  PROFESSIONAL_INITIAL_PROFILE,
  PROFESSIONAL_INITIAL_PROJECTS,
  PROFESSIONAL_INITIAL_PROPOSALS,
  PROFESSIONAL_INITIAL_REQUESTS,
  type ProfessionalActivity,
  type ProfessionalCaseStudy,
  type ProfessionalFeeTier,
  type ProfessionalLead,
  type ProfessionalProfile,
  type ProfessionalProject,
  type ProfessionalProposal,
  type ProfessionalRequest,
} from "@/mocks/professional";
import {
  formatProfessionalPortfolioAreaLabel,
  formatProfessionalPortfolioAreaSqFt,
  getProfessionalTotals,
  parseProfessionalPortfolioBudget,
} from "@/modules/professional/lib/formatProfessional";
import type {
  ProfessionalCaseStudyDraft,
  ProfessionalTotals,
  ProfessionalProposalDraft,
} from "@/modules/professional/types";
import { PROFESSIONAL_DEFAULT_PORTFOLIO_SCOPE } from "@/modules/professional/constants";

interface ProfessionalContextValue {
  credits: number;
  creditsExpireAt: string;
  profile: ProfessionalProfile;
  leads: ProfessionalLead[];
  proposals: ProfessionalProposal[];
  projects: ProfessionalProject[];
  activity: ProfessionalActivity[];
  requests: ProfessionalRequest[];
  caseStudies: ProfessionalCaseStudy[];
  feeTiers: ProfessionalFeeTier[];
  totals: ProfessionalTotals;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  addCredit: () => void;
  addCredits: (amount: number) => void;
  unlockLead: (leadId: string) => boolean;
  declineLead: (leadId: string) => void;
  submitProposal: (leadId: string, draft: ProfessionalProposalDraft) => boolean;
  completeRequest: (requestId: string) => void;
  updateProfile: (profile: ProfessionalProfile) => void;
  toggleAvailability: () => void;
  saveCaseStudy: (
    draft: ProfessionalCaseStudyDraft,
    caseStudyId?: string,
  ) => string | null;
  toggleCaseStudyStatus: (caseStudyId: string) => void;
  deleteCaseStudy: (caseStudyId: string) => void;
}

const ProfessionalContext =
  React.createContext<ProfessionalContextValue | null>(null);

function ProfessionalProvider({ children }: { children: React.ReactNode }) {
  const [credits, setCredits] = React.useState(PROFESSIONAL_INITIAL_CREDITS);
  const [profile, setProfile] = React.useState(PROFESSIONAL_INITIAL_PROFILE);
  const [leads, setLeads] = React.useState(PROFESSIONAL_INITIAL_LEADS);
  const [proposals, setProposals] = React.useState(
    PROFESSIONAL_INITIAL_PROPOSALS,
  );
  const [projects] = React.useState(PROFESSIONAL_INITIAL_PROJECTS);
  const [activity, setActivity] = React.useState(PROFESSIONAL_INITIAL_ACTIVITY);
  const [requests, setRequests] = React.useState(PROFESSIONAL_INITIAL_REQUESTS);
  const [caseStudies, setCaseStudies] = React.useState(
    PROFESSIONAL_INITIAL_CASE_STUDIES,
  );
  const [searchQuery, setSearchQuery] = React.useState("");

  const totals = React.useMemo(
    () => getProfessionalTotals(leads, proposals, projects),
    [leads, proposals, projects],
  );

  const addCredits = React.useCallback((amount: number) => {
    if (amount <= 0) return;
    setCredits((current) => current + amount);
  }, []);

  const addCredit = React.useCallback(() => {
    addCredits(1);
  }, [addCredits]);

  const unlockLead = React.useCallback(
    (leadId: string) => {
      const lead = leads.find((item) => item.id === leadId);
      if (!lead || lead.status !== "new" || credits <= 0) return false;

      setLeads((current) =>
        current.map((item) =>
          item.id === leadId ? { ...item, status: "unlocked" } : item,
        ),
      );
      setCredits((current) => Math.max(0, current - 1));
      setActivity((current) => [
        {
          id: `act-${Date.now()}`,
          title: "Lead unlocked",
          meta: `${lead.title} · Just now`,
          amountLabel: "1 credit",
          tone: "neutral",
          imageSrc: lead.imageSrc,
        },
        ...current,
      ]);
      return true;
    },
    [credits, leads],
  );

  const declineLead = React.useCallback((leadId: string) => {
    setLeads((current) =>
      current.map((item) =>
        item.id === leadId ? { ...item, status: "declined" } : item,
      ),
    );
  }, []);

  const submitProposal = React.useCallback(
    (leadId: string, draft: ProfessionalProposalDraft) => {
      const lead = leads.find((item) => item.id === leadId);
      const fee = Number(draft.fee.replace(/[^\d]/g, ""));
      if (
        !lead ||
        lead.status === "declined" ||
        !fee ||
        !draft.timeline.trim()
      ) {
        return false;
      }

      const proposal: ProfessionalProposal = {
        id: `prop-${Date.now()}`,
        leadId,
        title: lead.title,
        client: lead.client,
        fee,
        timeline: draft.timeline.trim(),
        status: "sent",
        updated: "Sent just now",
        note: draft.note.trim() || "Studio proposal submitted.",
      };

      setProposals((current) => [
        proposal,
        ...current.filter((item) => item.leadId !== leadId),
      ]);
      setLeads((current) =>
        current.map((item) =>
          item.id === leadId
            ? {
                ...item,
                status: "proposed",
                pipeline: "awaiting-unlock",
                badgeLabel: "Quote Sent · Awaiting Unlock",
                badgeClass: "bg-sand/50 text-foreground",
                quoteMeta: `Your Quote: ₹${fee.toLocaleString("en-IN")} · ${draft.timeline.trim()}`,
              }
            : item,
        ),
      );
      setActivity((current) => [
        {
          id: `act-${Date.now()}`,
          title: "Proposal sent",
          meta: `${lead.title} · Just now`,
          amountLabel: `₹${fee.toLocaleString("en-IN")}`,
          tone: "positive",
          imageSrc: lead.imageSrc,
        },
        ...current,
      ]);
      return true;
    },
    [leads],
  );

  const completeRequest = React.useCallback((requestId: string) => {
    setRequests((current) =>
      current.map((item) =>
        item.id === requestId ? { ...item, status: "done" } : item,
      ),
    );
  }, []);

  const updateProfile = React.useCallback(
    (nextProfile: ProfessionalProfile) => {
      const firstName = nextProfile.firstName.trim();
      const lastName = nextProfile.lastName.trim();
      const contactName =
        `${firstName} ${lastName}`.trim() || nextProfile.contactName.trim();

      setProfile({
        ...nextProfile,
        firstName,
        lastName,
        contactName,
        studioName: nextProfile.studioName.trim() || "Interia Design Studio",
        city: nextProfile.city.trim(),
        email: nextProfile.email.trim(),
        phone: nextProfile.phone.trim(),
      });
    },
    [],
  );

  const toggleAvailability = React.useCallback(() => {
    setProfile((current) => {
      const acceptingBriefs = !current.acceptingBriefs;
      return {
        ...current,
        acceptingBriefs,
        availabilityLabel: acceptingBriefs
          ? "Accepting Q1 Briefs"
          : "Paused for new briefs",
      };
    });
  }, []);

  const saveCaseStudy = React.useCallback(
    (draft: ProfessionalCaseStudyDraft, caseStudyId?: string) => {
      const title = draft.title.trim();
      const scopeLabel = draft.scopeLabel.trim();
      const location = draft.location.trim();
      const budgetLabel = draft.budgetLabel.trim();
      const areaSqFt = formatProfessionalPortfolioAreaSqFt(draft.areaSqFt);
      if (!title) return null;
      if (draft.status === "published" && (!scopeLabel || !budgetLabel)) {
        return null;
      }

      const budgetValue = parseProfessionalPortfolioBudget(budgetLabel);
      const updatedAt = new Date().toISOString().slice(0, 10);
      const photos = draft.photos.map((photo, index) => ({
        ...photo,
        label:
          index === 0 ? "Cover Photo" : photo.label || `Photo ${index + 1}`,
      }));
      const imageSrc = photos[0]?.src || PROFESSIONAL_CASE_STUDY_IMAGES[0];
      const nextId = caseStudyId ?? `case-${Date.now()}`;

      setCaseStudies((current) => {
        const existing = current.find((item) => item.id === nextId);
        const nextCaseStudy = {
          id: nextId,
          title,
          scopeLabel:
            scopeLabel ||
            existing?.scopeLabel ||
            PROFESSIONAL_DEFAULT_PORTFOLIO_SCOPE,
          location: location || existing?.location || "",
          budgetLabel: budgetLabel || existing?.budgetLabel || "",
          budgetValue,
          year: existing?.year || String(new Date().getFullYear()),
          areaSqFt: areaSqFt || existing?.areaSqFt || "",
          areaLabel: formatProfessionalPortfolioAreaLabel(
            areaSqFt || existing?.areaSqFt || "",
          ),
          story: draft.story.trim(),
          tags: draft.tags,
          photos,
          featured: draft.featured,
          briefMatches: existing?.briefMatches ?? 0,
          status: draft.status,
          updatedAt,
          imageSrc,
        };

        if (existing) {
          return current.map((item) =>
            item.id === nextId ? nextCaseStudy : item,
          );
        }

        return [nextCaseStudy, ...current];
      });

      return nextId;
    },
    [],
  );

  const toggleCaseStudyStatus = React.useCallback((caseStudyId: string) => {
    setCaseStudies((current) =>
      current.map((item) =>
        item.id === caseStudyId
          ? {
              ...item,
              status: item.status === "published" ? "draft" : "published",
              updatedAt: new Date().toISOString().slice(0, 10),
            }
          : item,
      ),
    );
  }, []);

  const deleteCaseStudy = React.useCallback((caseStudyId: string) => {
    setCaseStudies((current) =>
      current.filter((item) => item.id !== caseStudyId),
    );
  }, []);

  const value = React.useMemo(
    () => ({
      credits,
      creditsExpireAt: PROFESSIONAL_CREDITS_EXPIRES_AT,
      profile,
      leads,
      proposals,
      projects,
      activity,
      requests,
      caseStudies,
      feeTiers: PROFESSIONAL_FEE_TIERS,
      totals,
      searchQuery,
      setSearchQuery,
      addCredit,
      addCredits,
      unlockLead,
      declineLead,
      submitProposal,
      completeRequest,
      updateProfile,
      toggleAvailability,
      saveCaseStudy,
      toggleCaseStudyStatus,
      deleteCaseStudy,
    }),
    [
      activity,
      addCredit,
      addCredits,
      caseStudies,
      completeRequest,
      credits,
      declineLead,
      deleteCaseStudy,
      leads,
      profile,
      projects,
      proposals,
      requests,
      saveCaseStudy,
      searchQuery,
      submitProposal,
      toggleAvailability,
      toggleCaseStudyStatus,
      totals,
      unlockLead,
      updateProfile,
    ],
  );

  return (
    <ProfessionalContext.Provider value={value}>
      {children}
    </ProfessionalContext.Provider>
  );
}

function useProfessional() {
  const context = React.useContext(ProfessionalContext);
  if (!context) {
    throw new Error("useProfessional must be used within ProfessionalProvider");
  }
  return context;
}

ProfessionalProvider.displayName = "ProfessionalProvider";

export { ProfessionalProvider, useProfessional };
