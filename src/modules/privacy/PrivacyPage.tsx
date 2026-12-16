import { PrivacyContent } from "@/modules/privacy/components/PrivacyContent";

import { StaticPageHeader } from "@/components/shared/static-page-header/StaticPageHeader";

function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white text-cta-dark">
      <StaticPageHeader />
      <main>
        <PrivacyContent />
      </main>
    </div>
  );
}

PrivacyPage.displayName = "PrivacyPage";

export { PrivacyPage };
