"use client";

import * as React from "react";

import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";
import { CONTACT_INQUIRY_TYPES } from "@/modules/contact/constants";

import { SplitLink } from "@/components/shared/split-link/SplitLink";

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
        <input
          id="contact-full-name"
          name="fullName"
          type="text"
          autoComplete="name"
          placeholder="Jane Doe"
          className="h-12 w-full rounded-2xl border border-foreground/15 bg-background px-5 text-base text-foreground placeholder:text-foreground/40 focus:border-foreground focus:outline-none"
        />
      </ContactField>

      <ContactField label="EMAIL ADDRESS" id="contact-email">
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="jane@example.com"
          className="h-12 w-full rounded-2xl border border-foreground/15 bg-background px-5 text-base text-foreground placeholder:text-foreground/40 focus:border-foreground focus:outline-none"
        />
      </ContactField>

      <ContactField label="INQUIRY TYPE" id="contact-inquiry-type">
        <div className="relative">
          <select
            id="contact-inquiry-type"
            name="inquiryType"
            defaultValue={CONTACT_INQUIRY_TYPES[0]}
            className="h-12 w-full appearance-none rounded-2xl border border-foreground/15 bg-background px-5 text-base text-foreground focus:border-foreground focus:outline-none"
          >
            {CONTACT_INQUIRY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          <ChevronDown
            size={16}
            className="pointer-events-none absolute top-1/2 right-5 -translate-y-1/2 text-foreground/60"
            aria-hidden
          />
        </div>
      </ContactField>

      <ContactField label="MESSAGE" id="contact-message">
        <textarea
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
      <label
        htmlFor={id}
        className="text-[0.8125rem] font-semibold tracking-[0.04em] text-foreground"
      >
        {label}
      </label>
      {children}
    </div>
  );
}

ContactDialogueForm.displayName = "ContactDialogueForm";

export { ContactDialogueForm };
