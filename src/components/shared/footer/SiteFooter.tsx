"use client";

import { usePathname } from "next/navigation";

import { Footer } from "@/components/shared/footer";

const HOMEOWNER_PANEL_PREFIX = "/homeowner";
const PROFESSIONAL_PANEL_PREFIX = "/professional";

function isWorkspacePanelPath(pathname: string) {
  return (
    pathname === HOMEOWNER_PANEL_PREFIX ||
    pathname.startsWith(`${HOMEOWNER_PANEL_PREFIX}/`) ||
    pathname === PROFESSIONAL_PANEL_PREFIX ||
    pathname.startsWith(`${PROFESSIONAL_PANEL_PREFIX}/`)
  );
}

function SiteFooter() {
  const pathname = usePathname();

  if (isWorkspacePanelPath(pathname)) {
    return null;
  }

  return <Footer />;
}

SiteFooter.displayName = "SiteFooter";

export { SiteFooter };
