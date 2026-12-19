import type { Metadata } from "next";

import ProfessionalProjects from "@/modules/professional/ProfessionalProjects";
import { PROFESSIONAL_PAGE_COPY } from "@/modules/professional/constants";

export const metadata: Metadata = {
  title: PROFESSIONAL_PAGE_COPY.projects.metadataTitle,
};

export default function ProfessionalProjectsPage() {
  return <ProfessionalProjects />;
}
