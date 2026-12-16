#!/usr/bin/env node
import { copyFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const src = resolve(root, "scripts/next.config.merge.ts");
const dest = resolve(root, "next.config.ts");

copyFileSync(src, dest);
console.log("Synced next.config.ts from scripts/next.config.merge.ts");