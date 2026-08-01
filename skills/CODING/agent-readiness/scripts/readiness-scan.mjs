// Node 22+ runs the typed domain module directly; this file is the required CLI boundary.
export {
  consumeProbeApproval,
  createRepairManifest,
  importRecognizedLegacyState,
  readReadinessState,
  recheckReadiness,
  scanReadiness,
  validateReadinessCatalog,
  validateReadinessReport,
  verifyRepairManifest,
  writeReadinessState,
} from "./readiness-core.ts";

import { scanCli } from "./readiness-core.ts";

if (import.meta.url === `file://${process.argv[1]}`) {
  scanCli(process.argv.slice(2)).catch((error) => {
    process.stderr.write(`${error instanceof Error ? error.message : "agent-readiness scanner failed"}\n`);
    process.exitCode = 1;
  });
}
