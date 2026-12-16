#!/usr/bin/env node
/** Drop duplicate root `app/` so only `src/app` is used. */
import { rmSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const legacyApp = resolve(root, "app");
if (existsSync(legacyApp)) {
  rmSync(legacyApp, { recursive: true, force: true });
  console.log("Removed legacy app/");
} else {
  console.log("No legacy app/ folder");
}