import type { ReactNode } from "react";

import { Navbar } from "@/components/shared";

interface HomepageShellProps {
  children: ReactNode;
}

function HomepageShell({ children }: HomepageShellProps) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar activeLink="/" />
      {children}
    </div>
  );
}

HomepageShell.displayName = "HomepageShell";

export { HomepageShell };
