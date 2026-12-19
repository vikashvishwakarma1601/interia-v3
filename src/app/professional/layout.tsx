import type { ReactNode } from "react";

import { ProfessionalProvider } from "@/modules/professional/ProfessionalProvider";
import { ProfessionalShell } from "@/modules/professional/ProfessionalShell";

export default function ProfessionalLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <ProfessionalProvider>
      <ProfessionalShell>{children}</ProfessionalShell>
    </ProfessionalProvider>
  );
}
