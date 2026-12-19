import type { HomeownerCrmQuote } from "@/mocks/homeowner-crm";
import type { HomeownerCrmTotals } from "@/modules/homeowner/crm/types";

export function splitHomeownerCrmName(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return {
    firstName: parts[0] ?? "",
    lastName: parts.slice(1).join(" "),
  };
}

export function joinHomeownerCrmName(firstName: string, lastName: string) {
  return `${firstName.trim()} ${lastName.trim()}`.trim();
}

export function getHomeownerCrmInitials(name: string) {
  const initials = name
    .split(/\s+/)
    .map((part) => part.charAt(0).toUpperCase())
    .filter(Boolean)
    .slice(0, 2)
    .join("");

  return initials || "ER";
}

export function formatHomeownerCrmCredits(credits: number) {
  return credits === 1 ? "1 Credit" : `${credits} Credits`;
}

export function formatHomeownerCrmFee(fee: number) {
  return `₹${fee.toLocaleString("en-IN")}`;
}

export function formatHomeownerCrmResponseCount(count: number) {
  if (count === 0) return "0";
  return `${count} Studio${count > 1 ? "s" : ""}`;
}

export function formatHomeownerCrmProposalCount(count: number) {
  if (count === 0) return "No Proposals";
  return count === 1 ? "1 Proposal" : `${count} Proposals`;
}

export function parseHomeownerCrmBudgetMax(meta: string) {
  const matches = meta.replace(/,/g, "").match(/\d+/g);
  if (!matches?.length) return 0;
  return Math.max(...matches.map(Number));
}

export function getHomeownerCrmQuoteStageLabel(
  status: HomeownerCrmQuote["status"],
) {
  if (status === "active") return "Reviewing";
  if (status === "archived") return "Archived";
  return "Draft";
}

export function getHomeownerCrmTotals(
  quotes: HomeownerCrmQuote[],
): HomeownerCrmTotals {
  let responses = 0;
  let unlocked = 0;
  let active = 0;

  for (const quote of quotes) {
    if (quote.status === "active") active += 1;
    responses += quote.responses.length;
    for (const response of quote.responses) {
      if (response.unlocked) unlocked += 1;
    }
  }

  return {
    quotes: quotes.length,
    responses,
    unlocked,
    active,
  };
}
