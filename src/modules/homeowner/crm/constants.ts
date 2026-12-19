import type { Icon as PhosphorIcon } from "@/icons/phosphor";
import {
  BookmarkSimple,
  ChatCircleDots,
  ListDashes,
  MagnifyingGlass,
} from "@/icons/phosphor";

export const HOMEOWNER_CRM_AVATAR_MAX_BYTES = 2 * 1024 * 1024;
export const HOMEOWNER_CRM_AVATAR_TYPES = [
  "image/jpeg",
  "image/png",
  "image/gif",
] as const;

export const HOMEOWNER_CRM_QUOTES_PER_PAGE = 4;
export const HOMEOWNER_CRM_RESPONSES_PER_PAGE = 4;

export const HOMEOWNER_CRM_QUOTE_FILTERS = [
  { id: "all", label: "All" },
  { id: "active", label: "Reviewing" },
  { id: "draft", label: "Draft" },
  { id: "archived", label: "Archived" },
] as const;

export const HOMEOWNER_CRM_PIPELINE_FILTERS = [
  { id: "all", label: "All" },
  { id: "active", label: "Reviewing" },
  { id: "draft", label: "Draft" },
] as const;

export const HOMEOWNER_CRM_QUOTE_STAGE_OPTIONS = [
  { value: "active", label: "Reviewing" },
  { value: "draft", label: "Draft" },
  { value: "archived", label: "Archived" },
] as const;

export const HOMEOWNER_CRM_RESPONSE_FILTERS = [
  { id: "all", label: "All" },
  { id: "unlocked", label: "Unlocked" },
  { id: "locked", label: "Locked" },
  { id: "shortlisted", label: "Shortlisted" },
] as const;

export const HOMEOWNER_CRM_INSPECTOR_FILTERS = [
  { id: "all", label: "All" },
  { id: "unlocked", label: "Unlocked" },
  { id: "locked", label: "Locked" },
] as const;

export const HOMEOWNER_CRM_CREDIT_PACKS = [
  { amount: 1, label: "1 Credit", price: "₹499" },
  { amount: 5, label: "5 Credits", price: "₹1,999" },
  { amount: 10, label: "10 Credits", price: "₹3,499" },
] as const;

export interface HomeownerDashboardNavItem {
  href: string;
  label: string;
  icon: PhosphorIcon;
  countKey?: "quotes" | "responses";
}

/** Sidebar destinations for the homeowner CRM workspace. */
export const HOMEOWNER_DASHBOARD_NAV: HomeownerDashboardNavItem[] = [
  {
    href: "/homeowner",
    label: "Dashboard",
    icon: ListDashes,
    countKey: "quotes",
  },
  {
    href: "/homeowner/saved-quotes",
    label: "Saved Quotes",
    icon: BookmarkSimple,
    countKey: "quotes",
  },
  {
    href: "/homeowner/studio-responses",
    label: "Studio Responses",
    icon: ChatCircleDots,
    countKey: "responses",
  },
  {
    href: "/homeowner/browse-studios",
    label: "Browse Studios",
    icon: MagnifyingGlass,
  },
];
