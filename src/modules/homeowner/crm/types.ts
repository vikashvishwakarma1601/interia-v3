import type { HomeownerCrmQuoteStatus } from "@/mocks/homeowner-crm";

export type HomeownerCrmQuoteFilter = "all" | "active" | "draft" | "archived";
export type HomeownerCrmQuoteSort = "recent" | "proposals" | "budget-high";
export type HomeownerCrmResponseFilter =
  "all" | "unlocked" | "locked" | "shortlisted";
export type HomeownerCrmResponseSort = "newest" | "rating" | "fee-low";

export interface HomeownerCrmQuoteDraft {
  title: string;
  meta: string;
  desc: string;
  status?: HomeownerCrmQuoteStatus;
}

export interface HomeownerCrmTotals {
  quotes: number;
  responses: number;
  unlocked: number;
  active: number;
}
