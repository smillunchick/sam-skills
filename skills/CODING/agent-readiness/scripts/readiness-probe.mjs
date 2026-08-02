// Node 22.18+ runs the typed probe domain directly; this is the required CLI boundary.
export {
  approveProbeManifest,
  createProbeManifest,
  executeApprovedProbe,
  reserveProbeApproval,
} from "./readiness-probe-core.ts";

import { probeCli } from "./readiness-probe-core.ts";

if (import.meta.url === `file://${process.argv[1]}`) {
  probeCli(process.argv.slice(2)).catch((error) => {
    process.stderr.write(`${error instanceof Error ? error.message : "readiness probe failed"}\n`);
    process.exitCode = 1;
  });
}
