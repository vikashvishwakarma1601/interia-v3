#!/usr/bin/env node
/**
 * Restore nextjs/saas-starter routes under src/app/ (login, dashboard, api).
 * Run from repo root: node scripts/restore-saas-routes.mjs
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const BASE =
  "https://raw.githubusercontent.com/nextjs/saas-starter/main/app";

const FILES = [
  "(login)/sign-in/page.tsx",
  "(login)/sign-up/page.tsx",
  "(login)/login.tsx",
  "(login)/actions.ts",
  "(dashboard)/layout.tsx",
  "(dashboard)/page.tsx",
  "(dashboard)/terminal.tsx",
  "(dashboard)/pricing/page.tsx",
  "(dashboard)/pricing/submit-button.tsx",
  "(dashboard)/dashboard/layout.tsx",
  "(dashboard)/dashboard/page.tsx",
  "(dashboard)/dashboard/general/page.tsx",
  "(dashboard)/dashboard/activity/page.tsx",
  "(dashboard)/dashboard/activity/loading.tsx",
  "(dashboard)/dashboard/security/page.tsx",
  "api/user/route.ts",
  "api/team/route.ts",
  "api/stripe/checkout/route.ts",
  "api/stripe/webhook/route.ts",
];

async function main() {
  for (const rel of FILES) {
    const url = `${BASE}/${rel}`;
    const dest = join(ROOT, "src", "app", rel);
    const res = await fetch(url);
    if (!res.ok) {
      console.error(`Failed ${url}: ${res.status}`);
      process.exitCode = 1;
      continue;
    }
    let body = await res.text();
    body = body.replaceAll("@/app/(login)", "@/app/(login)");
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, body);
    console.log(`wrote src/app/${rel}`);
  }
}

main();