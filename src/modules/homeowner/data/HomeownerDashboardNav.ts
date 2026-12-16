import type { LucideIcon } from "lucide-react";
import {
  ClipboardList,
  Heart,
  LayoutDashboard,
  MessageCircle,
  Settings,
  Sparkles,
  Video,
} from "lucide-react";

export interface HomeownerDashboardNavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

/** Sidebar destinations for the homeowner hub (Figma: Homeowner Dashboard canvas). */
export const HOMEOWNER_DASHBOARD_NAV: HomeownerDashboardNavItem[] = [
  { href: "/homeowner", label: "Overview", icon: LayoutDashboard },
  { href: "/homeowner/saved-designers", label: "Saved Designers", icon: Heart },
  {
    href: "/homeowner/saved-inspirations",
    label: "Saved Inspirations",
    icon: Sparkles,
  },
  { href: "/homeowner/consultation", label: "Consultation", icon: Video },
  { href: "/homeowner/messages", label: "Messages", icon: MessageCircle },
  {
    href: "/homeowner/requirements",
    label: "Requirements",
    icon: ClipboardList,
  },
  { href: "/homeowner/settings", label: "Settings", icon: Settings },
];
