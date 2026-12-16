"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

interface AuthLayoutProps {
  leftPanel: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

function AuthLayout({ leftPanel, children, className }: AuthLayoutProps) {
  return (
    <div
      className={cn(
        "flex min-h-screen w-full flex-col bg-background lg:flex-row",
        className,
      )}
    >
      <div className="relative hidden w-full lg:flex lg:w-1/2">{leftPanel}</div>

      <div className="flex w-full flex-col items-center justify-center bg-background px-6 py-12 sm:px-12 lg:w-1/2 lg:px-24">
        {children}
      </div>
    </div>
  );
}

AuthLayout.displayName = "AuthLayout";

export { AuthLayout };
export type { AuthLayoutProps };
