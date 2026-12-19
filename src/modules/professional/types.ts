import type {
  ProfessionalDiscipline,
  ProfessionalLeadStatus,
  ProfessionalProposalStatus,
} from "@/mocks/professional";

export type ProfessionalLeadFilter = "all" | ProfessionalLeadStatus;
export type ProfessionalBriefFilter =
  "all" | "needs-quote" | "awaiting-unlock" | "unlocked";
export type ProfessionalProposalFilter = "all" | ProfessionalProposalStatus;
export type ProfessionalDisciplineFilter = "all" | ProfessionalDiscipline;
export type ProfessionalCommissionFilter =
  "all" | "design" | "unlocked" | "handover";
export type ProfessionalPortfolioFilter = "all" | "published" | "draft";
export type ProfessionalPortfolioSort = "matches" | "updated" | "budget";

export interface ProfessionalTotals {
  openLeads: number;
  proposals: number;
  shortlisted: number;
  pipelineValue: number;
  activeProjects: number;
  winRate: number;
}

export interface ProfessionalProposalDraft {
  fee: string;
  timeline: string;
  note: string;
}

export interface ProfessionalCaseStudyDraft {
  title: string;
  scopeLabel: string;
  location: string;
  budgetLabel: string;
  areaSqFt: string;
  story: string;
  tags: string[];
  photos: { id: string; src: string; label: string }[];
  featured: boolean;
  status: "published" | "draft";
}
