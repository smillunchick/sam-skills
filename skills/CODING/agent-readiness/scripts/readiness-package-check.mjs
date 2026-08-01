import { access } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = new URL("../", import.meta.url);
const required = [
  "SKILL.md",
  "criteria/readiness-criteria.json",
  "schemas/readiness-criteria.schema.json",
  "schemas/readiness-report.schema.json",
  "schemas/readiness-state.schema.json",
  "schemas/readiness-probe-manifest.schema.json",
  "scripts/readiness-scan.mjs",
  "scripts/readiness-probe.mjs",
];

await Promise.all(required.map((path) => access(join(fileURLToPath(root), path))));
process.stdout.write("readiness package structure is valid\n");
