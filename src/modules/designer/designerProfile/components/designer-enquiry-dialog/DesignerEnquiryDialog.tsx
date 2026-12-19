"use client";

import * as React from "react";

import { CheckCircle, X } from "@/icons/phosphor";
import { Dialog as RadixDialog } from "radix-ui";

import {
  DESIGNER_ENQUIRY_ACCEPTED_PICTURE_TYPES,
  DESIGNER_ENQUIRY_BUDGET_OPTIONS,
  DESIGNER_ENQUIRY_MAX_PICTURE_BYTES,
  DESIGNER_ENQUIRY_PROJECT_OPTIONS,
} from "@/modules/designer/designerProfile/constants";

import { FileUploadZone } from "@/components/shared/file-upload-zone/FileUploadZone";
import { Icon } from "@/icons/Icon";
import { Button } from "@/components/ui/button/button";
import { Input } from "@/components/ui/input/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select/select";
import { Textarea } from "@/components/ui/textarea/textarea";
import { Typography } from "@/components/ui/typography/typography";

const ACCEPTED_PICTURE_TYPES = new Set<string>(
  DESIGNER_ENQUIRY_ACCEPTED_PICTURE_TYPES,
);

const fieldLabelClassName =
  "px-0 text-[0.6875rem] font-medium uppercase tracking-[0.04em] text-muted-foreground";

interface DesignerEnquiryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  studioName: string;
}

function DesignerEnquiryDialog({
  open,
  onOpenChange,
  studioName,
}: DesignerEnquiryDialogProps) {
  const [projectType, setProjectType] = React.useState<string>(
    DESIGNER_ENQUIRY_PROJECT_OPTIONS[0].value,
  );
  const [budget, setBudget] = React.useState<string>(
    DESIGNER_ENQUIRY_BUDGET_OPTIONS[0].value,
  );
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [pictures, setPictures] = React.useState<File[]>([]);
  const [emailError, setEmailError] = React.useState<string>();
  const [pictureError, setPictureError] = React.useState<string>();
  const [submitted, setSubmitted] = React.useState(false);
  const descriptionId = React.useId();
  const picturesId = React.useId();

  React.useEffect(() => {
    if (!open) return;
    setProjectType(DESIGNER_ENQUIRY_PROJECT_OPTIONS[0].value);
    setBudget(DESIGNER_ENQUIRY_BUDGET_OPTIONS[0].value);
    setEmail("");
    setMessage("");
    setPictures([]);
    setEmailError(undefined);
    setPictureError(undefined);
    setSubmitted(false);
  }, [open]);

  function handlePictures(files: File[]) {
    if (files.length === 0) return;

    const accepted: File[] = [];
    let nextError: string | undefined;

    for (const file of files) {
      if (!ACCEPTED_PICTURE_TYPES.has(file.type)) {
        nextError = "Only JPG and PNG images can be attached.";
        continue;
      }
      if (file.size > DESIGNER_ENQUIRY_MAX_PICTURE_BYTES) {
        nextError = "Each image must be 10 MB or smaller.";
        continue;
      }
      accepted.push(file);
    }

    setPictureError(nextError);
    if (accepted.length === 0) return;

    setPictures((current) => {
      const seen = new Set(current.map((file) => `${file.name}:${file.size}`));
      const next = [...current];
      for (const file of accepted) {
        const key = `${file.name}:${file.size}`;
        if (seen.has(key)) continue;
        seen.add(key);
        next.push(file);
      }
      return next;
    });
  }

  function removePicture(file: File) {
    setPictures((current) =>
      current.filter(
        (item) => item.name !== file.name || item.size !== file.size,
      ),
    );
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextEmail = email.trim();
    const nextEmailError = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nextEmail)
      ? undefined
      : "Enter a valid email.";

    setEmailError(nextEmailError);
    if (nextEmailError) return;

    setSubmitted(true);
  }

  return (
    <RadixDialog.Root open={open} onOpenChange={onOpenChange}>
      <RadixDialog.Portal>
        <RadixDialog.Overlay className="fixed inset-0 z-[80] bg-foreground/40" />
        <RadixDialog.Content className="fixed top-1/2 left-1/2 z-[80] flex max-h-[min(100%-2rem,44rem)] w-[min(100%-2rem,36rem)] -translate-x-1/2 -translate-y-1/2 flex-col gap-6 overflow-y-auto rounded-card border border-border bg-card p-6 shadow-lift outline-none md:p-8">
          {submitted ? (
            <div className="flex flex-col items-center gap-3 py-6 text-center">
              <Icon
                icon={CheckCircle}
                size="xl"
                weight="fill"
                color="primary"
              />
              <RadixDialog.Title asChild>
                <Typography as="h2" variant="headline3">
                  Enquiry Sent
                </Typography>
              </RadixDialog.Title>
              <RadixDialog.Description asChild>
                <Typography as="p" variant="bodySmall" color="muted">
                  {studioName} has received your project brief and will reply to
                  your email shortly.
                </Typography>
              </RadixDialog.Description>
              <Button
                type="button"
                className="mt-2"
                onClick={() => onOpenChange(false)}
              >
                Done
              </Button>
            </div>
          ) : (
            <>
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <RadixDialog.Title asChild>
                    <Typography as="h2" variant="headline3">
                      Enquire with {studioName}
                    </Typography>
                  </RadixDialog.Title>
                  <RadixDialog.Description asChild>
                    <Typography as="p" variant="caption" color="muted">
                      Share your project basics. Studios typically respond
                      within 24 hours.
                    </Typography>
                  </RadixDialog.Description>
                </div>
                <RadixDialog.Close asChild>
                  <Button
                    type="button"
                    variant="secondary"
                    size="icon-sm"
                    aria-label="Close enquiry dialog"
                  >
                    <Icon icon={X} size="sm" color="inherit" />
                  </Button>
                </RadixDialog.Close>
              </div>

              <form
                className="flex flex-col gap-4"
                noValidate
                onSubmit={handleSubmit}
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Select
                    label="Project Type"
                    options={[...DESIGNER_ENQUIRY_PROJECT_OPTIONS]}
                    value={projectType}
                    onValueChange={setProjectType}
                    fullWidth
                  />
                  <Select
                    label="Estimated Budget"
                    options={[...DESIGNER_ENQUIRY_BUDGET_OPTIONS]}
                    value={budget}
                    onValueChange={setBudget}
                    fullWidth
                  />
                </div>
                <Input
                  label="Your Email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  error={emailError}
                  autoComplete="email"
                />
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-3 px-1">
                    <Label
                      htmlFor={descriptionId}
                      className={fieldLabelClassName}
                    >
                      Project Description
                    </Label>
                    <Typography variant="caption" color="muted">
                      Optional
                    </Typography>
                  </div>
                  <Textarea
                    id={descriptionId}
                    rows={3}
                    textareaSize="sm"
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-3 px-1">
                    <Label htmlFor={picturesId} className={fieldLabelClassName}>
                      Add Pictures
                    </Label>
                    <Typography variant="caption" color="muted">
                      Optional
                    </Typography>
                  </div>
                  <FileUploadZone
                    id={picturesId}
                    variant="compact"
                    title="Click to attach room photos or inspiration"
                    description="JPG, PNG up to 10 MB each"
                    maxSizeMB={10}
                    accept="image/jpeg,image/png"
                    multiple
                    onFilesSelected={handlePictures}
                  />
                  {pictureError ? (
                    <Typography variant="caption" color="error" role="alert">
                      {pictureError}
                    </Typography>
                  ) : null}
                  {pictures.length > 0 ? (
                    <ul className="flex flex-col gap-1">
                      {pictures.map((file) => (
                        <li
                          key={`${file.name}-${file.size}`}
                          className="flex items-center justify-between gap-2"
                        >
                          <Typography
                            variant="caption"
                            color="muted"
                            className="truncate"
                          >
                            {file.name}
                          </Typography>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-sm"
                            aria-label={`Remove ${file.name}`}
                            onClick={() => removePicture(file)}
                          >
                            <Icon icon={X} size="xs" color="inherit" />
                          </Button>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="uppercase"
                    onClick={() => onOpenChange(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" size="sm">
                    Send Enquiry
                  </Button>
                </div>
              </form>
            </>
          )}
        </RadixDialog.Content>
      </RadixDialog.Portal>
    </RadixDialog.Root>
  );
}

DesignerEnquiryDialog.displayName = "DesignerEnquiryDialog";

export { DesignerEnquiryDialog };
