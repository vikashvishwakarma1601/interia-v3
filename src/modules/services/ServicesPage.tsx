import {
  HOMEPAGE_PROFESSIONALS,
  HOMEPAGE_SERVICES,
} from "@/modules/homepage/constants";

import { Navbar } from "@/components/shared/navbar/navbar";
import { SplitLink } from "@/components/shared/split-link/SplitLink";
import { ServiceCategoriesSection } from "@/modules/homepage/sections/ServiceCategoriesSection";

function ServiceMark({ id }: { id: string }) {
  const stroke = {
    fill: "none" as const,
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinejoin: "round" as const,
    strokeLinecap: "round" as const,
  };

  return (
    <svg viewBox="0 0 80 80" className="h-16 w-16 text-foreground" aria-hidden>
      {id === "architecture" ? (
        <>
          <circle cx="40" cy="40" r="18" {...stroke} />
          <path d="M40 22v36M22 40h36" {...stroke} />
        </>
      ) : id === "landscaping" ? (
        <>
          <path d="M40 16 62 40 40 64 18 40Z" {...stroke} />
          <path d="M40 28 52 40 40 52 28 40Z" {...stroke} />
        </>
      ) : id === "kitchen" ? (
        <path d="M24 28h12l4-8 4 8h12l-8 10 4 14H28l4-14Z" {...stroke} />
      ) : (
        <>
          <rect x="22" y="22" width="36" height="36" {...stroke} />
          <path d="M22 22 58 58" {...stroke} />
          <path d="M40 22v18h18" {...stroke} />
        </>
      )}
    </svg>
  );
}

function ServicesPage() {
  const { tiles } = HOMEPAGE_SERVICES;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar activeLink="/services" />
      <main className="pb-16">
        <ServiceCategoriesSection
          titleAs="h1"
          ctaHref="#service-directory"
          cardHref="/designer"
        />

        <section
          id="service-directory"
          className="scroll-mt-28 mx-2.5 max-w-[1600px] rounded-[32px] bg-secondary p-6 md:p-12 lg:mx-auto"
        >
          <div className="grid gap-6 md:grid-cols-2">
            {tiles.map((tile) => (
              <article
                key={tile.id}
                className="flex h-full flex-col items-start gap-6 rounded-[24px] bg-background p-8 md:p-10"
              >
                <ServiceMark id={tile.id} />
                <div className="flex flex-col gap-3">
                  <h2 className="text-[1.5rem] leading-none font-medium tracking-[-0.02em]">
                    {tile.title}
                  </h2>
                  {tile.description ? (
                    <p className="max-w-[600px] text-base leading-[1.6] text-foreground/75">
                      {tile.description}
                    </p>
                  ) : null}
                </div>
                <div className="h-px w-full bg-foreground/15" />
                <span className="inline-flex items-center gap-1.5 rounded-full border border-foreground/15 px-4 py-[9px] text-[0.6875rem] font-semibold tracking-[0.04em]">
                  <span
                    className="size-1 rounded-full bg-foreground"
                    aria-hidden
                  />
                  {tile.badge}
                </span>
              </article>
            ))}
          </div>
        </section>

        <div className="mx-auto mt-10 flex max-w-[1600px] justify-center px-6">
          <SplitLink
            href={HOMEPAGE_PROFESSIONALS.cta.href}
            label={HOMEPAGE_PROFESSIONALS.cta.label}
          />
        </div>
      </main>
    </div>
  );
}

ServicesPage.displayName = "ServicesPage";

export { ServicesPage };
