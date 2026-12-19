"use client";

import type { ReactNode } from "react";

import { ProfessionalSidebar } from "@/modules/professional/ProfessionalSidebar";

function ProfessionalShell({ children }: { children: ReactNode }) {
  return (
    <div
      data-theme="professional"
      className="min-h-screen bg-background font-sans text-foreground antialiased"
    >
      <div className="mx-auto flex min-h-screen max-w-[1440px] flex-col gap-5 p-4 md:p-6 lg:flex-row">
        <ProfessionalSidebar />
        <div className="flex min-w-0 flex-1 flex-col gap-5">{children}</div>
      </div>
    </div>
  );
}

ProfessionalShell.displayName = "ProfessionalShell";

export { ProfessionalShell };
