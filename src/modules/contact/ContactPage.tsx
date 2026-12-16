import { ConnectionHubContent } from "@/modules/contact/components/ConnectionHubContent";

import { StaticPageHeader } from "@/components/shared/static-page-header/StaticPageHeader";

function ContactPage() {
  return (
    <div className="min-h-screen bg-white text-contact-ink">
      <StaticPageHeader />
      <main>
        <ConnectionHubContent />
      </main>
    </div>
  );
}

ContactPage.displayName = "ContactPage";

export { ContactPage };
