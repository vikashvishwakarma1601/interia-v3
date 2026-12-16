"use client";

import * as React from "react";

import { atelierHomepageFont } from "@/modules/homepage/fonts";

import { Navbar } from "@/components/shared";

interface HomepageShellProps {
  children: React.ReactNode;
}

function HomepageShell({ children }: HomepageShellProps) {
  return (
    <div className="min-h-screen bg-atelier-warm text-atelier-ink">
      <Navbar activeLink="/" />
      <div className={atelierHomepageFont.className}>{children}</div>
    </div>
  );
}

HomepageShell.displayName = "HomepageShell";

export { HomepageShell };
