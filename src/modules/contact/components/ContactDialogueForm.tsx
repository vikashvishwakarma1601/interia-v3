"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { CONTACT_INQUIRY_TYPES } from "@/modules/contact/constants";

import { SplitLink } from "@/components/shared/split-link/SplitLink";
import { Input, Textarea, Label, Select } from "@/components/ui";

interface ContactDialogueFormProps {
  className?: string;
}

function ContactDialogueForm({ className }: ContactDialogueFormProps) {
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    window.setTimeout(() => setIsSubmitting(false), 800);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn("flex flex-col gap-8", className)}
      noValidate
    >
      <ContactField label="FULL NAME" id="contact-full-name">
        <Input
          appearance="plain"
          id="contact-full-name"
          name="fullName"
          type="text"
          autoComplete="name"
          placeholder="Jane Doe"
          className="h-12 w-full rounded-2xl border border-foreground/15 bg-background px-5 text-base text-foreground placeholder:text-foreground/40 focus:border-foreground focus:outline-none"
        />
      </ContactField>

      <ContactField label="EMAIL ADDRESS" id="contact-email">
        <Input
          appearance="plain"
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="jane@example.com"
          className="h-12 w-full rounded-2xl border border-foreground/15 bg-background px-5 text-base text-foreground placeholder:text-foreground/40 focus:border-foreground focus:outline-none"
        />
      </ContactField>

      <ContactField label="INQUIRY TYPE" id="contact-inquiry-type">
        <Select
          id="contact-inquiry-type"
          name="inquiryType"
          defaultValue={CONTACT_INQUIRY_TYPES[0]}
          options={CONTACT_INQUIRY_TYPES.map((type) => ({
            value: type,
            label: type,
          }))}
          fullWidth
          triggerClassName="h-12 w-full rounded-2xl border border-foreground/15 bg-background px-5 text-base text-foreground hover:bg-background focus:border-foreground"
        />
      </ContactField>

      <ContactField label="MESSAGE" id="contact-message">
        <Textarea
          appearance="plain"
          id="contact-message"
          name="message"
          rows={4}
          placeholder="Briefly describe your intent..."
          className="min-h-28 w-full resize-none rounded-2xl border border-foreground/15 bg-background px-5 py-4 text-base text-foreground placeholder:text-foreground/40 focus:border-foreground focus:outline-none"
        />
      </ContactField>

      <SplitLink
        type="submit"
        disabled={isSubmitting}
        label={isSubmitting ? "Submitting..." : "Submit Inquiry"}
        className="self-start"
      />
    </form>
  );
}

interface ContactFieldProps {
  label: string;
  id: string;
  children: React.ReactNode;
}

function ContactField({ label, id, children }: ContactFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <Label
        htmlFor={id}
        className="text-[0.8125rem] font-semibold tracking-[0.04em] text-foreground"
      >
        {label}
      </Label>
      {children}
    </div>
  );
}

ContactDialogueForm.displayName = "ContactDialogueForm";

export { ContactDialogueForm };
