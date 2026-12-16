import type { ReactNode } from "react";

import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { ContactDialogueForm } from "@/modules/contact/components/ContactDialogueForm";
import {
  CONTACT_DIALOGUE,
  CONTACT_HERO,
  CONTACT_NETWORK,
  CONTACT_STUDIO,
} from "@/modules/contact/constants";

import { Typography } from "@/components/ui";

interface EditorialSectionHeaderProps {
  number: string;
  title: string;
}

function EditorialSectionHeader({
  number,
  title,
}: EditorialSectionHeaderProps) {
  return (
    <div className="flex items-start gap-4 border-b border-contact-accent pb-4">
      <Typography
        as="span"
        variant="headline1"
        className="font-extralight text-5xl leading-none tracking-tight text-contact-number"
      >
        {number}
      </Typography>
      <Typography
        as="h2"
        variant="headline3"
        className="pt-2 font-light leading-snug text-contact-ink"
      >
        {title}
      </Typography>
    </div>
  );
}

interface SectionLabelProps {
  children: ReactNode;
}

function SectionLabel({ children }: SectionLabelProps) {
  return (
    <Typography
      as="h3"
      variant="bodySmall"
      className="font-normal uppercase leading-none tracking-widest text-contact-body"
    >
      {children}
    </Typography>
  );
}

interface DashListItemProps {
  children: ReactNode;
  className?: string;
}

function DashListItem({ children, className }: DashListItemProps) {
  return (
    <li className={cn("flex items-start gap-2", className)}>
      <Typography
        as="span"
        variant="subtitle1"
        className="font-light leading-9 text-contact-accent"
        aria-hidden
      >
        —
      </Typography>
      <Typography
        as="span"
        variant="subtitle1"
        className="font-light leading-9 text-contact-body"
      >
        {children}
      </Typography>
    </li>
  );
}

function StudioColumn() {
  return (
    <section
      aria-labelledby="contact-studio-heading"
      className="w-full flex-col"
    >
      <div className="w-full flex pb-4">
        <EditorialSectionHeader
          number={CONTACT_STUDIO.number}
          title={CONTACT_STUDIO.title}
        />
        <div id="contact-studio-heading" className="sr-only">
          {CONTACT_STUDIO.title}
        </div>
      </div>

      <div className="flex flex-col gap-8 my-4 sm:flex-row">
        <div className="w-full flex flex-col gap-4">
          <SectionLabel>{CONTACT_STUDIO.headquarters.label}</SectionLabel>
          <address className="w-full not-italic">
            {CONTACT_STUDIO.headquarters.lines.map((line) => (
              <Typography
                key={line}
                as="span"
                variant="subtitle1"
                className="block font-light leading-9 text-contact-body"
              >
                {line}
              </Typography>
            ))}
          </address>
        </div>

        <div className="w-full flex flex-col gap-4">
          <SectionLabel>{CONTACT_STUDIO.officeHours.label}</SectionLabel>
          <ul className="w-full flex flex-col gap-2">
            {CONTACT_STUDIO.officeHours.items.map((item) => (
              <DashListItem key={item}>{item}</DashListItem>
            ))}
          </ul>
        </div>
      </div>
      <div className="relative h-48 w-full overflow-hidden mix-blend-multiply opacity-80">
        <div className="absolute inset-0 bg-contact-map-overlay" aria-hidden />
        <Image
          src={CONTACT_STUDIO.mapImageSrc}
          alt="Map showing studio location in Copenhagen design district"
          fill
          className="object-cover object-left"
          sizes="(max-width: 1024px) 100vw, 310px"
        />
        <div
          className="absolute inset-0 bg-white mix-blend-saturation"
          aria-hidden
        />
      </div>
    </section>
  );
}

function NetworkColumn() {
  return (
    <section
      aria-labelledby="contact-network-heading"
      className="flex flex-col"
    >
      <div className="w-full flex pb-4">
        <EditorialSectionHeader
          number={CONTACT_NETWORK.number}
          title={CONTACT_NETWORK.title}
        />
        <div id="contact-network-heading" className="sr-only">
          {CONTACT_NETWORK.title}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 my-4">
        <div className="w-full flex flex-col gap-4">
          <SectionLabel>{CONTACT_NETWORK.directLines.label}</SectionLabel>
          <div className="w-full flex flex-col gap-4">
            {CONTACT_NETWORK.directLines.items.map((item) => (
              <div key={item.label} className="flex flex-col gap-1">
                <Typography
                  as="span"
                  variant="bodySmall"
                  className="font-light text-contact-body"
                >
                  {item.label}
                </Typography>
                <Typography
                  asChild
                  variant="subtitle1"
                  className="font-light leading-9 text-contact-body transition-colors hover:text-contact-accent"
                >
                  <Link href={item.href}>{item.value}</Link>
                </Typography>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full flex justify-start sm:justify-around">
          <div className="flex flex-col gap-4">
            <SectionLabel>{CONTACT_NETWORK.socialChannels.label}</SectionLabel>
            <ul className="flex flex-col gap-4">
              {CONTACT_NETWORK.socialChannels.items.map((item) => (
                <li key={item.label}>
                  <Typography
                    asChild
                    variant="subtitle1"
                    className="font-light leading-9 text-contact-body transition-colors hover:text-contact-accent"
                  >
                    <Link
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3"
                    >
                      <span className="text-contact-accent">—</span>
                      {item.label}
                    </Link>
                  </Typography>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function DialogueColumn() {
  return (
    <section
      aria-labelledby="contact-dialogue-heading"
      className="flex flex-col gap-8"
    >
      <div className="w-full flex pb-4">
        <EditorialSectionHeader
          number={CONTACT_DIALOGUE.number}
          title={CONTACT_DIALOGUE.title}
        />
      </div>
      <div id="contact-dialogue-heading" className="sr-only">
        {CONTACT_DIALOGUE.title}
      </div>
      <ContactDialogueForm />
    </section>
  );
}

function ConnectionHubContent() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-24 px-6 pb-32 pt-40 lg:px-22">
      <header className="flex flex-col gap-6">
        <Typography
          as="h1"
          variant="headline1"
          className="font-extralight text-5xl leading-tight tracking-tight text-contact-ink"
        >
          {CONTACT_HERO.title}
        </Typography>
        <Typography
          as="p"
          variant="subtitle1"
          className="max-w-3xl font-light leading-9 text-contact-body"
        >
          {CONTACT_HERO.description}
        </Typography>
      </header>

      <div className="w-full flex">
        <div className="w-full flex flex-col gap-12">
          <StudioColumn />
          <NetworkColumn />
          <DialogueColumn />
        </div>
      </div>
    </div>
  );
}

ConnectionHubContent.displayName = "ConnectionHubContent";

export { ConnectionHubContent };
