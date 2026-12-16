#!/usr/bin/env node
/**
 * Merge production-ready Interia (src/app layout) into this saas-starter repo.
 *
 * Prereq: Interia at ../../Interia/Interia (or set INTERIA_ROOT).
 * Run from saas-starter root: node scripts/merge-interia.mjs
 */
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const SAAS_ROOT = resolve(__dirname, "..");
const INTERIA_ROOT = process.env.INTERIA_ROOT
  ? resolve(process.env.INTERIA_ROOT)
  : resolve(SAAS_ROOT, "../../Interia/Interia");

if (!existsSync(INTERIA_ROOT)) {
  console.error(`Interia not found at ${INTERIA_ROOT}. Set INTERIA_ROOT=...`);
  process.exit(1);
}

function ensureDir(p) {
  mkdirSync(p, { recursive: true });
}

/** Move root app/ → src/app/(saas)/ preserving URLs via route group */
function restructureSaasApp() {
  const legacyApp = join(SAAS_ROOT, "app");
  const srcApp = join(SAAS_ROOT, "src", "app");
  const saasGroup = join(srcApp, "(saas)");

  if (existsSync(legacyApp) && !existsSync(saasGroup)) {
    ensureDir(join(SAAS_ROOT, "src"));
    cpSync(legacyApp, saasGroup, { recursive: true });
    rmSync(legacyApp, { recursive: true, force: true });
    console.log("Moved app/ → src/app/(saas)/");
  }
}

function copyInteriaTree() {
  const pairs = [
    ["src/app", "src/app"],
    ["src/components", "src/components"],
    ["src/modules", "src/modules"],
    ["src/mocks", "src/mocks"],
    ["src/styles", "src/styles"],
    ["src/types", "src/types"],
    ["src/lib", "src/lib"],
    ["src/providers", "src/providers"],
    ["src/hooks", "src/hooks"],
    ["src/store", "src/store"],
    ["src/constants", "src/constants"],
    ["src/schemas", "src/schemas"],
    ["src/api", "src/api"],
    ["middleware.ts", "middleware.ts"],
    ["public", "public"],
  ];

  for (const [relFrom, relTo] of pairs) {
    const from = join(INTERIA_ROOT, relFrom);
    const to = join(SAAS_ROOT, relTo);
    if (!existsSync(from)) continue;
    ensureDir(dirname(to));
    cpSync(from, to, { recursive: true, force: true, filter: (src) => !src.includes("node_modules") });
    console.log(`Synced ${relFrom}`);
  }
}

/** Keep SaaS lib/db, auth, payments; Interia lib merged manually if conflicts */
function preserveSaasBackend() {
  const backup = join(SAAS_ROOT, ".merge-backup-lib");
  const lib = join(SAAS_ROOT, "src", "lib");
  const saasLib = join(SAAS_ROOT, "lib");
  if (existsSync(saasLib) && !existsSync(join(lib, "db"))) {
    ensureDir(lib);
    for (const name of ["db", "auth", "payments"]) {
      const src = join(saasLib, name);
      if (existsSync(src)) cpSync(src, join(lib, name), { recursive: true, force: true });
    }
    if (existsSync(join(saasLib, "utils.ts"))) {
      cpSync(join(saasLib, "utils.ts"), join(lib, "saas-utils.ts"), { force: true });
    }
    rmSync(saasLib, { recursive: true, force: true });
    console.log("Moved lib/db|auth|payments → src/lib/");
  }
}

function writeRootLayoutStub() {
  const layout = join(SAAS_ROOT, "src", "app", "layout.tsx");
  if (existsSync(layout)) return;
  writeFileSync(
    layout,
    `import type { ReactNode } from "react";
import type { Metadata } from "next";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: { default: "Interia", template: "%s | Interia" },
  description: "Interior design marketplace",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
`,
  );
}

function patchTsconfig() {
  const tsconfigPath = join(SAAS_ROOT, "tsconfig.json");
  const raw = readFileSync(tsconfigPath, "utf8");
  const json = JSON.parse(raw);
  json.compilerOptions.paths = {
    ...(json.compilerOptions.paths ?? {}),
    "@/mocks/*": ["src/mocks/*"],
    "@/styles/*": ["src/styles/*"],
    "@/types/*": ["src/types/*"],
    "@/modules/*": ["src/modules/*"],
    "@/components/*": ["src/components/*"],
    "@/lib/*": ["src/lib/*"],
    "@/providers/*": ["src/providers/*"],
    "@/*": ["src/*", "./*"],
  };
  writeFileSync(tsconfigPath, `${JSON.stringify(json, null, 2)}\n`);
}

function main() {
  console.log(`Merging Interia from ${INTERIA_ROOT} into ${SAAS_ROOT}`);
  restructureSaasApp();
  copyInteriaTree();
  preserveSaasBackend();
  writeRootLayoutStub();
  patchTsconfig();
  console.log("\nDone. Next steps:");
  console.log("  1. Merge package.json dependencies (Interia UI stack + saas-starter db/stripe)");
  console.log("  2. Resolve src/app/layout.tsx (combine QueryProvider + SaaS session)");
  console.log("  3. Merge middleware (auth + homeowner guards)");
  console.log("  4. pnpm install && pnpm run build");
}

main();