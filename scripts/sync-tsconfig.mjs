#!/usr/bin/env node
import { copyFileSync, readFileSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dest = resolve(root, "tsconfig.json");
const src = resolve(root, "scripts/tsconfig.merge.json");

copyFileSync(src, dest);
console.log("Synced tsconfig.json from scripts/tsconfig.merge.json");