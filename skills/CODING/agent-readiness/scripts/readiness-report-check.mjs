export { validateReadinessReport } from "./readiness-core.ts";

import { readFile } from "node:fs/promises";
import { validateReadinessReport } from "./readiness-core.ts";

async function main(argv) {
  if (argv.length !== 2 || argv[0] !== "--file") {
    throw new Error("usage: readiness-report-check.mjs --file <report.json>");
  }
  const body = await readFile(argv[1], "utf8");
  validateReadinessReport(JSON.parse(body));
  process.stdout.write("readiness report is valid\n");
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main(process.argv.slice(2)).catch((error) => {
    process.stderr.write(`${error instanceof Error ? error.message : "report validation failed"}\n`);
    process.exitCode = 1;
  });
}
