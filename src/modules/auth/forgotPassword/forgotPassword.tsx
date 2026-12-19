"use client";

import * as React from "react";

import { ArrowLeft } from "@/icons/phosphor";
import { EyeOff } from "@/icons/lucide";
import Link from "next/link";

import { Icon } from "@/icons/Icon";
import { NeedHelpCard } from "@/components/shared/need-help-card/NeedHelpCard";
import { SecureAuthLayout } from "@/components/shared/secure-auth-layout/SecureAuthLayout";
import { Button, Input, Typography } from "@/components/ui";

export default function ForgotPassword() {
  return (
    <SecureAuthLayout onBack={() => window.history.back()}>
      <div className="flex w-full max-w-sm flex-col items-center gap-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex size-16 items-center justify-center rounded-full bg-primary/10">
            <Icon
              icon={EyeOff}
              size="xl"
              color="inherit"
              className="text-primary"
            />
          </div>

          <div className="flex flex-col gap-2">
            <Typography variant="headline3" color="default">
              Forgot password?
            </Typography>
            <Typography variant="body" color="muted">
              No worries, we&apos;ll send you reset instructions to your inbox.
            </Typography>
          </div>
        </div>

        <form className="flex w-full flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Typography variant="bodySmallBold" as="label" color="default">
              Email address
            </Typography>
            <Input type="email" placeholder="name@company.com" />
          </div>

          <Link href="/auth/verify-email">
            <Button type="submit" variant="primary" fullWidth>
              Send reset link
            </Button>
          </Link>

          <Button
            variant="plain"
            type="button"
            onClick={() => window.history.back()}
            className="flex cursor-pointer items-center justify-center gap-2 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <Icon
              icon={ArrowLeft}
              size="sm"
              color="inherit"
              className="text-muted-foreground"
            />
            Back to log in
          </Button>
        </form>
      </div>
      <NeedHelpCard />
    </SecureAuthLayout>
  );
}

ForgotPassword.displayName = "ForgotPasswordPage";
