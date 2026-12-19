import type {
  ProfessionalCaseStudy,
  ProfessionalLead,
  ProfessionalProfile,
  ProfessionalProject,
  ProfessionalProposal,
  ProfessionalDiscipline,
} from "@/mocks/professional";
import type { ProfessionalTotals } from "@/modules/professional/types";
import { PROFESSIONAL_MONTHS } from "@/modules/professional/constants";

export function getProfessionalInitials(name: string) {
  const initials = name
    .split(/\s+/)
    .map((part) => part.charAt(0).toUpperCase())
    .filter(Boolean)
    .slice(0, 2)
    .join("");

  return initials || "NA";
}

export function formatProfessionalCredits(credits: number) {
  return credits === 1 ? "1 Credit" : `${credits} Credits`;
}

export function formatProfessionalCreditsExpiry(isoDate: string) {
  const [year, month, day] = isoDate.split("-").map(Number);
  const monthLabel = PROFESSIONAL_MONTHS[(month ?? 1) - 1] ?? "";
  return `${day} ${monthLabel} ${year}`;
}

export function formatProfessionalFee(fee: number) {
  return `₹${fee.toLocaleString("en-IN")}`;
}

export function formatProfessionalDiscipline(
  discipline: ProfessionalDiscipline,
) {
  if (discipline === "architecture") return "Architecture";
  if (discipline === "interior") return "Interior";
  return "Architecture & Interior";
}

export function formatProfessionalLeadStatus(
  status: ProfessionalLead["status"],
) {
  if (status === "unlocked") return "Unlocked";
  if (status === "proposed") return "Proposed";
  if (status === "declined") return "Declined";
  return "New";
}

export function formatProfessionalProposalStatus(
  status: ProfessionalProposal["status"],
) {
  if (status === "viewed") return "Viewed";
  if (status === "shortlisted") return "Shortlisted";
  if (status === "won") return "Won";
  if (status === "lost") return "Lost";
  return "Sent";
}

export function getProfessionalTotals(
  leads: ProfessionalLead[],
  proposals: ProfessionalProposal[],
  projects: ProfessionalProject[],
): ProfessionalTotals {
  const openLeads = leads.filter(
    (lead) => lead.pipeline === "needs-quote" || lead.pipeline === "unlocked",
  ).length;
  const shortlisted = proposals.filter(
    (proposal) => proposal.status === "shortlisted",
  ).length;
  const won = proposals.filter((proposal) => proposal.status === "won").length;
  const decided = proposals.filter(
    (proposal) => proposal.status === "won" || proposal.status === "lost",
  ).length;
  const pipelineValue = proposals
    .filter(
      (proposal) =>
        proposal.status === "sent" ||
        proposal.status === "viewed" ||
        proposal.status === "shortlisted",
    )
    .reduce((sum, proposal) => sum + proposal.fee, 0);

  return {
    openLeads,
    proposals: proposals.length,
    shortlisted,
    pipelineValue,
    activeProjects: projects.filter((project) => project.status !== "completed")
      .length,
    winRate: decided === 0 ? 0 : Math.round((won / decided) * 100),
  };
}

export function getProfessionalWorkMix(leads: ProfessionalLead[]) {
  const mix = {
    interior: 0,
    architecture: 0,
    both: 0,
  };

  for (const lead of leads) {
    mix[lead.discipline] += 1;
  }

  return [
    { id: "interior", label: "Interior", value: mix.interior },
    { id: "architecture", label: "Architecture", value: mix.architecture },
    { id: "both", label: "Turnkey", value: mix.both },
  ];
}

export function splitProfessionalName(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return {
    firstName: parts[0] ?? "",
    lastName: parts.slice(1).join(" "),
  };
}

export function joinProfessionalName(firstName: string, lastName: string) {
  return `${firstName.trim()} ${lastName.trim()}`.trim();
}

export function getProfessionalGreeting(profile: ProfessionalProfile) {
  return `Hello, ${profile.studioName}!`;
}

export function formatProfessionalPortfolioRowMeta(
  caseStudy: ProfessionalCaseStudy,
) {
  if (caseStudy.status === "draft") {
    return `${caseStudy.areaLabel} · Draft`;
  }
  if (caseStudy.featured) {
    return `${caseStudy.areaLabel} · Featured`;
  }
  return `${caseStudy.areaLabel} · ${caseStudy.year}`;
}

export function formatProfessionalPortfolioMatches(
  caseStudy: ProfessionalCaseStudy,
) {
  return caseStudy.status === "draft" ? "—" : String(caseStudy.briefMatches);
}

export function parseProfessionalPortfolioBudget(budgetLabel: string) {
  const lakhMatch = budgetLabel.replace(/,/g, "").match(/([\d.]+)\s*L/i);
  if (lakhMatch) {
    return Math.round(Number(lakhMatch[1]) * 100000);
  }
  const digits = Number(budgetLabel.replace(/[^\d.]/g, ""));
  return Number.isFinite(digits) ? digits : 0;
}

export function formatProfessionalPortfolioAreaSqFt(areaSqFt: string) {
  const digits = areaSqFt.replace(/[^\d]/g, "");
  if (!digits) return "";
  return Number(digits).toLocaleString("en-IN");
}

export function formatProfessionalPortfolioAreaLabel(areaSqFt: string) {
  const formatted = formatProfessionalPortfolioAreaSqFt(areaSqFt);
  return formatted ? `${formatted} sq ft` : "—";
}

export function formatProfessionalPortfolioPreviewMeta(
  scopeLabel: string,
  budgetLabel: string,
  areaSqFt: string,
) {
  const area = formatProfessionalPortfolioAreaSqFt(areaSqFt);
  return [scopeLabel, budgetLabel, area ? `${area} sq ft` : ""]
    .filter(Boolean)
    .join(" · ");
}
