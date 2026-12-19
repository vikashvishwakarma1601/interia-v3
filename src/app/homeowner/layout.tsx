import type { ReactNode } from "react";

import { HomeownerCrmProvider } from "@/modules/homeowner/crm/HomeownerCrmProvider";
import { HomeownerCrmShell } from "@/modules/homeowner/crm/HomeownerCrmShell";

export default function HomeownerLayout({ children }: { children: ReactNode }) {
  return (
    <HomeownerCrmProvider>
      <HomeownerCrmShell>{children}</HomeownerCrmShell>
    </HomeownerCrmProvider>
  );
}
