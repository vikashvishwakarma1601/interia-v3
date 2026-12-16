"use client";

import * as React from "react";

import { Plus } from "lucide-react";
import Link from "next/link";

import { Icon } from "@/components/shared/icon/icon";

function HomeownerOverviewFab() {
  return (
    <Link
      href="/homeowner/requirements/post"
      className="fixed bottom-20 right-6 z-30 flex size-16 items-center justify-center rounded-full bg-primary text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:right-10"
      aria-label="Start a new project"
    >
      <Icon icon={Plus} iconVariant="lucide" size="lg" className="text-white" />
    </Link>
  );
}

HomeownerOverviewFab.displayName = "HomeownerOverviewFab";

export { HomeownerOverviewFab };
