import type { Metadata } from "next";

import ProfessionalSettings from "@/modules/professional/ProfessionalSettings";
import { PROFESSIONAL_PAGE_COPY } from "@/modules/professional/constants";

export const metadata: Metadata = {
  title: PROFESSIONAL_PAGE_COPY.settings.metadataTitle,
};

export default function ProfessionalSettingsPage() {
  return <ProfessionalSettings />;
}
