import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export { loadReadinessCatalog, validateReadinessCatalog } from "./readiness-core.ts";
import { loadReadinessCatalog, validateReadinessCatalog } from "./readiness-core.ts";

const SKILL_ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DEFAULT_VIEW_PATH = join(SKILL_ROOT, "references", "criteria-catalog.md");

export async function checkCatalogParity({ viewPath = DEFAULT_VIEW_PATH } = {}) {
  const catalog = await loadReadinessCatalog();
  validateReadinessCatalog(catalog);
  const view = await readFile(viewPath, "utf8");
  for (const criterion of catalog.criteria) {
    if (!view.includes(`\`${criterion.id}\``)) {
      throw new Error(`criteria catalog view does not include ${criterion.id}`);
    }
  }
  return { criteria: catalog.criteria.length, catalogId: catalog.catalogId };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  checkCatalogParity().then((result) => {
    process.stdout.write(`criteria catalog is valid (${result.criteria} criteria)\n`);
  }).catch((error) => {
    process.stderr.write(`${error instanceof Error ? error.message : "catalog validation failed"}\n`);
    process.exitCode = 1;
  });
}
