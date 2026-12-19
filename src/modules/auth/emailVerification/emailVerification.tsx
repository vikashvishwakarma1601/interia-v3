"use client";

import * as React from "react";

import { EnvelopeSimple, ArrowsClockwise } from "@/icons/phosphor";

import { Icon } from "@/icons/Icon";
import { NeedHelpCard } from "@/components/shared/need-help-card/NeedHelpCard";
import { SecureAuthLayout } from "@/components/shared/secure-auth-layout/SecureAuthLayout";
import { Button, Typography } from "@/components/ui";

interface EmailVerificationProps {
  email?: string;
}

function EmailVerification({
  email = "hello@example.com",
}: EmailVerificationProps) {
  return (
    <SecureAuthLayout onBack={() => window.history.back()}>
      <div className="flex w-full max-w-md flex-col items-center gap-8">
        <div className="flex size-20 items-center justify-center rounded-full bg-primary/10">
          <Icon
            icon={EnvelopeSimple}
            size="xl"
            color="inherit"
            className="text-primary"
          />
        </div>

        <div className="flex flex-col items-center gap-3 text-center">
          <Typography variant="headline3" color="default">
            Check your inbox
          </Typography>
          <Typography variant="body" color="muted">
            We&apos;ve sent a verification link to{" "}
            <span className="font-medium text-foreground">{email}</span>. Please
            click the link to activate your account and start your journey.
          </Typography>
        </div>

        <div className="flex w-full flex-col items-center gap-4">
          <Button type="button" variant="primary" fullWidth>
            Open Email App
          </Button>

          <div className="flex flex-col items-center gap-3">
            <Typography variant="caption" color="muted">
              Didn&apos;t receive the email? Check your spam folder or
            </Typography>

            <Button
              variant="plain"
              type="button"
              className="flex cursor-pointer items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/5"
            >
              <Icon
                icon={ArrowsClockwise}
                size="sm"
                color="inherit"
                className="text-primary"
              />
              Resend Email
            </Button>
          </div>
        </div>
        <NeedHelpCard />
      </div>
    </SecureAuthLayout>
  );
}

EmailVerification.displayName = "EmailVerification";

export { EmailVerification };
export type { EmailVerificationProps };
