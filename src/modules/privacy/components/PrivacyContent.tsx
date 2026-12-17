import {
  PRIVACY_HERO,
  PRIVACY_SECTIONS,
  PRIVACY_TOC,
} from "@/modules/privacy/constants";

import { LegalDocument } from "@/components/shared/legal-document/LegalDocument";

function PrivacyContent() {
  return (
    <LegalDocument
      title={PRIVACY_HERO.title}
      lastUpdated={PRIVACY_HERO.lastUpdated}
      tocLabel="Privacy policy sections"
      toc={PRIVACY_TOC}
      sections={PRIVACY_SECTIONS}
    />
  );
}

PrivacyContent.displayName = "PrivacyContent";

export { PrivacyContent };
