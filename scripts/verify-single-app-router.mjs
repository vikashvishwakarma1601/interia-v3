#!/usr/bin/env node
import { existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const legacyApp = resolve(root, "app");
const srcApp = resolve(root, "src", "app");

if (existsSync(legacyApp) && existsSync(srcApp)) {
  console.error(
    "\n❌ Both `app/` and `src/app/` exist. Next.js will break CSS paths (e.g. ../styles/tokens.css).\n" +
      "   Run: rm -rf app\n",
  );
  process.exit(1);
}

if (!existsSync(srcApp)) {
  console.error("\n❌ Missing `src/app/`. Restore from Interia or run merge scripts.\n");
  process.exit(1);
}

console.log("✓ Using src/app as the App Router root");