import type { ReactNode } from "react";

import { Dashboard } from "@/modules/homeowner/dashboard/Dashboard";

export default function HomeownerLayout({ children }: { children: ReactNode }) {
  return <Dashboard>{children}</Dashboard>;
}
