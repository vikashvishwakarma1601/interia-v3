import { PrivacyContent } from "@/modules/privacy/components/PrivacyContent";

import { Navbar } from "@/components/shared/navbar/navbar";

function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <PrivacyContent />
      </main>
    </div>
  );
}

PrivacyPage.displayName = "PrivacyPage";

export { PrivacyPage };
