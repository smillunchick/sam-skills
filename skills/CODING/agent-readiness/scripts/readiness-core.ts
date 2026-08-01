// Stable scanner facade. Cohesive modules own validation, discovery/scoring, state, and repair behavior.
export { loadReadinessCatalog, validateReadinessCatalog, validateReadinessReport } from "./readiness-validation.ts";
export { scanReadiness } from "./readiness-scoring.ts";
export { scanCli } from "./readiness-repair.ts";
export { consumeProbeApproval, importRecognizedLegacyState, readReadinessState, writeReadinessState } from "./readiness-state.ts";
export { createRepairManifest, recheckReadiness, verifyRepairManifest } from "./readiness-repair.ts";
