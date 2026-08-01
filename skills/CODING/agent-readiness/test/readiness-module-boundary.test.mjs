import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const scripts = join(dirname(fileURLToPath(import.meta.url)), "..", "scripts");
test("readiness implementation has cohesive bounded modules behind an implementation-free stable facade", async () => {
  const modules = (await readdir(scripts)).filter((name) => name.endsWith(".ts"));
  assert.equal(modules.includes("readiness-runtime.ts"), false, "old readiness monolith must not remain");
  for (const module of modules) {
    const source = await readFile(join(scripts, module), "utf8");
    assert.ok(source.split("\n").length <= 500, `${module} exceeds the 500-line module boundary`);
    assert.ok(Buffer.byteLength(source) <= 30_000, `${module} exceeds the 30KB module boundary`);
  }
  const facade = await readFile(join(scripts, "readiness-core.ts"), "utf8");
  assert.match(facade, /export .*scanReadiness/s);
  assert.match(facade, /export .*writeReadinessState/s);
  assert.doesNotMatch(facade, /(?:^|\n)(?:export )?(?:async )?function /, "facade must not contain implementation bodies");
});
