"use client";

import * as React from "react";

import { ArrowRight, ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";
import { CONTACT_INQUIRY_TYPES } from "@/modules/contact/constants";

import { Button, Typography } from "@/components/ui";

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
          className="w-full bg-transparent py-2.5 text-base font-light leading-normal text-contact-ink placeholder:text-contact-placeholder focus:outline-none"
        />
      </ContactField>

      <ContactField label="EMAIL ADDRESS" id="contact-email">
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="jane@example.com"
          className="w-full bg-transparent py-2.5 text-base font-light leading-normal text-contact-ink placeholder:text-contact-placeholder focus:outline-none"
        />
      </ContactField>

      <ContactField label="INQUIRY TYPE" id="contact-inquiry-type">
        <div className="relative">
          <select
            id="contact-inquiry-type"
            name="inquiryType"
            defaultValue={CONTACT_INQUIRY_TYPES[0]}
            className="w-full appearance-none bg-transparent py-2 text-base font-light leading-6 text-contact-ink focus:outline-none"
          >
            {CONTACT_INQUIRY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          <ChevronDown
            size="md"
            color="inherit"
            className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-contact-body"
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
          className="min-h-28 w-full resize-none bg-transparent py-2 text-base font-light leading-6 text-contact-ink placeholder:text-contact-placeholder focus:outline-none"
        />
      </ContactField>

      <Button
        type="submit"
        disabled={isSubmitting}
        size="md"
        className="w-sm self-center"
      >
        <Typography
          as="span"
          variant="bodySmallMedium"
          className="uppercase tracking-widest text-contact-cream"
        >
          {isSubmitting ? "SUBMITTING..." : "SUBMIT INQUIRY"}
        </Typography>
        <ArrowRight size="sm" color="inherit" aria-hidden />
      </Button>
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
      <label htmlFor={id}>
        <Typography
          as="span"
          variant="bodySmall"
          className="font-normal uppercase leading-none tracking-widest text-contact-body"
        >
          {label}
        </Typography>
      </label>
      <div className="border-b border-contact-border-input">{children}</div>
    </div>
  );
}

ContactDialogueForm.displayName = "ContactDialogueForm";

export { ContactDialogueForm };
