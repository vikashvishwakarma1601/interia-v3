"use client";

import * as React from "react";

import { ArrowLeft, ShieldCheck, Lock, Certificate } from "@/icons/phosphor";

import { cn } from "@/lib/utils";

import { Icon } from "@/icons/Icon";
import { Typography, Button } from "@/components/ui";

interface SecureAuthLayoutProps {
  children: React.ReactNode;
  sideContent?: React.ReactNode;
  onBack?: () => void;
  className?: string;
}

function SecureAuthLayout({
  children,
  sideContent,
  onBack,
  className,
}: SecureAuthLayoutProps) {
  return (
    <div
      className={cn(
        "flex min-h-screen w-full flex-col bg-background",
        className,
      )}
    >
      <main className="flex flex-1 flex-col items-center px-4 py-6 sm:px-8 sm:py-10">
        <div className="flex w-full max-w-3xl flex-col items-center gap-2">
          <header className="flex w-full items-center justify-between">
            <Button
              variant="plain"
              type="button"
              onClick={onBack}
              className="flex size-10 items-center justify-center rounded-full bg-muted transition-colors hover:bg-muted"
              aria-label="Go back"
            >
              <Icon
                icon={ArrowLeft}
                size="md"
                color="inherit"
                className="text-muted-foreground"
              />
            </Button>

            <div className="flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-1.5">
              <Icon
                icon={ShieldCheck}
                size="sm"
                color="inherit"
                className="text-primary"
              />
              <Typography variant="bodySmallMedium" color="default">
                Interia Secure
              </Typography>
            </div>
          </header>
        </div>

        <div className="flex w-full max-w-lg flex-1 flex-col items-start gap-10 pt-10 lg:flex-row">
          <div className="flex w-full flex-1 flex-col items-center">
            {children}
          </div>

          {sideContent && (
            <aside className="w-full lg:w-72 lg:shrink-0">{sideContent}</aside>
          )}
        </div>
      </main>

      <footer className="flex flex-col items-center gap-4 px-4 pb-6 pt-4">
        <div className="flex items-center gap-6 rounded-xl bg-card/40 px-6 py-3">
          <div className="flex items-center gap-2">
            <Icon
              icon={Lock}
              size="sm"
              color="inherit"
              className="text-muted-foreground"
            />
            <Typography variant="caption" color="muted">
              End-to-End Encrypted
            </Typography>
          </div>
          <div className="flex items-center gap-2">
            <Icon
              icon={Certificate}
              size="sm"
              color="inherit"
              className="text-muted-foreground"
            />
            <Typography variant="caption" color="muted">
              ISO 27001 Certified
            </Typography>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-1 text-center">
          <Typography variant="caption" color="muted">
            © 2024 Interia. All rights reserved.
          </Typography>
          <Typography
            variant="caption"
            color="muted"
            as="a"
            className="underline-offset-2 hover:underline"
          >
            Privacy Policy
          </Typography>
          <Typography variant="caption" color="muted">
            •
          </Typography>
          <Typography
            variant="caption"
            color="muted"
            as="a"
            className="underline-offset-2 hover:underline"
          >
            Terms of Service
          </Typography>
        </div>
      </footer>
    </div>
  );
}

SecureAuthLayout.displayName = "SecureAuthLayout";

export { SecureAuthLayout };
export type { SecureAuthLayoutProps };
