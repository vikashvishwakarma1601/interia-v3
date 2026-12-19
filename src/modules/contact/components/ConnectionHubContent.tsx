import Image from "next/image";
import Link from "next/link";

import { ContactDialogueForm } from "@/modules/contact/components/ContactDialogueForm";
import {
  CONTACT_DIALOGUE,
  CONTACT_HERO,
  CONTACT_NETWORK,
  CONTACT_STUDIO,
} from "@/modules/contact/constants";

function ConnectionHubContent() {
  return (
    <div className="bg-background px-2.5 pb-16">
      <header className="mx-auto flex max-w-[1600px] flex-col items-center gap-6 px-6 pt-16 pb-14 text-center md:pt-20 md:pb-16">
        <p className="inline-flex rounded-full border border-foreground/15 px-5 py-[9px] text-[0.8125rem] font-semibold tracking-[0.04em] text-foreground">
          Help Center
        </p>
        <h1 className="font-display flex max-w-5xl flex-wrap justify-center gap-x-[33px] text-[3.25rem] leading-[0.9] font-normal tracking-[-0.02em] text-foreground sm:text-[5rem] lg:text-[7rem]">
          {CONTACT_HERO.title.split(" ").map((word) => (
            <span key={word}>{word}</span>
          ))}
        </h1>
        <p className="max-w-2xl text-[1.125rem] leading-[1.6] text-foreground/75">
          {CONTACT_HERO.description}
        </p>
      </header>

      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-4">
        <div className="rounded-[32px] bg-secondary px-5 py-4 md:px-12 md:py-8">
          <section
            aria-labelledby="contact-studio-heading"
            className="flex flex-col gap-8 border-t border-foreground/15 py-12 first:border-t-0 md:flex-row md:gap-16"
          >
            <h2
              id="contact-studio-heading"
              className="font-display text-[2.5rem] leading-[1.05] font-normal tracking-[-0.02em] md:w-[38%] md:shrink-0 md:text-[4rem]"
            >
              <span className="mb-3 block font-sans text-[0.8125rem] font-semibold tracking-[0.04em]">
                {CONTACT_STUDIO.number}
              </span>
              {CONTACT_STUDIO.title}
            </h2>
            <div className="grid min-w-0 flex-1 gap-10 sm:grid-cols-2">
              <div className="flex flex-col gap-3">
                <p className="text-[0.8125rem] font-semibold tracking-[0.04em] text-foreground">
                  {CONTACT_STUDIO.headquarters.label}
                </p>
                <address className="text-[1.125rem] leading-[1.6] text-foreground/75 not-italic">
                  {CONTACT_STUDIO.headquarters.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
              <div className="flex flex-col gap-3">
                <p className="text-[0.8125rem] font-semibold tracking-[0.04em] text-foreground">
                  {CONTACT_STUDIO.officeHours.label}
                </p>
                <ul className="flex flex-col gap-2 text-[1.125rem] leading-[1.6] text-foreground/75">
                  {CONTACT_STUDIO.officeHours.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="relative h-48 overflow-hidden rounded-[20px] sm:col-span-2">
                <Image
                  src={CONTACT_STUDIO.mapImageSrc}
                  alt="Map showing studio location in Copenhagen design district"
                  fill
                  className="object-cover object-left"
                  sizes="(max-width: 1024px) 100vw, 800px"
                />
              </div>
            </div>
          </section>

          <section
            aria-labelledby="contact-network-heading"
            className="flex flex-col gap-8 border-t border-foreground/15 py-12 md:flex-row md:gap-16"
          >
            <h2
              id="contact-network-heading"
              className="font-display text-[2.5rem] leading-[1.05] font-normal tracking-[-0.02em] md:w-[38%] md:shrink-0 md:text-[4rem]"
            >
              <span className="mb-3 block font-sans text-[0.8125rem] font-semibold tracking-[0.04em]">
                {CONTACT_NETWORK.number}
              </span>
              {CONTACT_NETWORK.title}
            </h2>
            <div className="grid min-w-0 flex-1 gap-10 sm:grid-cols-2">
              <div className="flex flex-col gap-5">
                <p className="text-[0.8125rem] font-semibold tracking-[0.04em] text-foreground">
                  {CONTACT_NETWORK.directLines.label}
                </p>
                {CONTACT_NETWORK.directLines.items.map((item) => (
                  <div key={item.label} className="flex flex-col gap-1">
                    <span className="text-sm text-foreground/60">
                      {item.label}
                    </span>
                    <Link
                      href={item.href}
                      className="text-[1.125rem] leading-[1.6] text-foreground transition-colors duration-500 ease-decore hover:text-foreground/70"
                    >
                      {item.value}
                    </Link>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-4">
                <p className="text-[0.8125rem] font-semibold tracking-[0.04em] text-foreground">
                  {CONTACT_NETWORK.socialChannels.label}
                </p>
                <ul className="flex flex-col gap-3">
                  {CONTACT_NETWORK.socialChannels.items.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[1.125rem] leading-[1.6] text-foreground/75 transition-colors duration-500 ease-decore hover:text-foreground"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </div>

        <section
          aria-labelledby="contact-dialogue-heading"
          className="mx-auto w-full max-w-[856px] rounded-[32px] bg-secondary px-5 py-10 md:px-12 md:py-12"
        >
          <h2
            id="contact-dialogue-heading"
            className="font-display mb-8 text-[2.5rem] leading-[1.05] font-normal tracking-[-0.02em] md:text-[4rem]"
          >
            <span className="mb-3 block font-sans text-[0.8125rem] font-semibold tracking-[0.04em]">
              {CONTACT_DIALOGUE.number}
            </span>
            {CONTACT_DIALOGUE.title}
          </h2>
          <ContactDialogueForm />
        </section>
      </div>
    </div>
  );
}

ConnectionHubContent.displayName = "ConnectionHubContent";

export { ConnectionHubContent };
