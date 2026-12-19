import { DESIGNER_PROFILE_TAB_ITEMS } from "@/modules/designer/designerProfile/constants";

export type DesignerProfileTabSlug =
  (typeof DESIGNER_PROFILE_TAB_ITEMS)[number]["value"];

export function parseDesignerProfileTab(
  searchParams: URLSearchParams,
): DesignerProfileTabSlug {
  const raw = searchParams.get("tab");
  const match = DESIGNER_PROFILE_TAB_ITEMS.find((t) => t.value === raw);
  return match ? match.value : "about";
}

export function designerProfileHref(
  designerId: string,
  tab: DesignerProfileTabSlug = "about",
): string {
  if (tab === "about") {
    return `/designer/${designerId}`;
  }
  return `/designer/${designerId}?tab=${tab}`;
}
