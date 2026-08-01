import { createHash, randomUUID } from "node:crypto";
import { spawnSync } from "node:child_process";
import { constants } from "node:fs";
import {
  chmod,
  link,
  lstat,
  mkdir,
  open,
  readFile,
  readdir,
  realpath,
  rename,
  rm,
  stat,
  unlink,
} from "node:fs/promises";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

export type JsonRecord = Record<string, unknown>;
export type CriterionStatus = "passed" | "failed" | "unknown" | "skipped" | "stale";
export type ApplicationKind = "library" | "cli" | "service";

export const MAX_CATALOG_BYTES = 512_000;
export const MAX_JSON_BYTES = 1_000_000;
export const MAX_FINGERPRINT_FILE_BYTES = 1_000_000;
export const MAX_FINGERPRINT_TOTAL_BYTES = 10_000_000;
export const MAX_DISCOVERED_FILES = 5_000;
export const MAX_STATE_REPORTS = 50;
export const STATE_DIRECTORY = ".agent-readiness";
export const STATE_SCHEMA_VERSION = 1;
export const REPORT_SCHEMA_VERSION = 1;
export const PILLARS = [
  "testing",
  "documentation",
  "code-quality",
  "build-systems",
  "development-environment",
  "observability",
  "security",
  "standards",
] as const;
export const APPLICATION_TYPES = ["library", "cli", "service", "monorepo", "python", "mixed"] as const;
export const EXCLUDED_FINGERPRINT_PATHS = [".git/", ".agent-readiness/", "node_modules/", ".venv/", "__pycache__/"];
export const SKILL_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
export const DEFAULT_CATALOG_PATH = join(SKILL_ROOT, "criteria", "readiness-criteria.json");
export const SECRET_KEY = /(?:^|[-_])(token|secret|password|authorization|cookie|credential|private[-_]?key)(?:$|[-_])/i;

export function fail(message: string): never {
  throw new Error(`agent-readiness: ${message}`);
}

export function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function requireRecord(value: unknown, name: string): JsonRecord {
  if (!isRecord(value)) fail(`${name} must be an object`);
  return value;
}

export function requireString(value: unknown, name: string): string {
  if (typeof value !== "string" || value.length === 0) fail(`${name} must be a non-empty string`);
  return value;
}

export function requireStringArray(value: unknown, name: string, { allowEmpty = true }: { allowEmpty?: boolean } = {}): string[] {
  if (!Array.isArray(value) || (!allowEmpty && value.length === 0) || value.some((item) => typeof item !== "string" || item.length === 0)) {
    fail(`${name} must be ${allowEmpty ? "an array of strings" : "a non-empty array of strings"}`);
  }
  return value as string[];
}

export function requireKnownKeys(value: JsonRecord, keys: readonly string[], name: string): void {
  for (const key of Object.keys(value)) {
    if (!keys.includes(key)) fail(`${name} has unexpected field ${key}`);
  }
}

export function assertNoSecretLikeFields(value: unknown, path = "value"): void {
  if (Array.isArray(value)) {
    value.forEach((item, index) => assertNoSecretLikeFields(item, `${path}[${index}]`));
    return;
  }
  if (!isRecord(value)) return;
  for (const [key, child] of Object.entries(value)) {
    if (SECRET_KEY.test(key)) fail(`${path}.${key} is secret-like and cannot be stored`);
    assertNoSecretLikeFields(child, `${path}.${key}`);
  }
}

export function isSafeRelativePath(value: string): boolean {
  if (value.length === 0 || value.includes("\0") || value.startsWith("/") || value.startsWith("\\")) return false;
  const normalized = value.split(/[\\/]+/);
  return normalized.every((part) => part.length > 0 && part !== "." && part !== "..");
}

export function assertRootContained(root: string, candidate: string): void {
  const value = relative(resolve(root), resolve(candidate));
  if (value === "" || (!value.startsWith(`..${sep}`) && value !== "..")) return;
  fail(`path escapes repository root: ${candidate}`);
}

export function hash(value: string | Buffer): string {
  return createHash("sha256").update(value).digest("hex");
}

export function stableJson(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(stableJson).join(",")}]`;
  if (isRecord(value)) {
    return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${stableJson(value[key])}`).join(",")}}`;
  }
  return JSON.stringify(value);
}

export async function readBoundedJson(path: string, limit: number, name: string): Promise<unknown> {
  const details = await lstat(path);
  if (!details.isFile() || details.isSymbolicLink() || details.nlink !== 1) fail(`${name} must be a regular, non-hard-linked file`);
  if (details.size > limit) fail(`${name} exceeds ${limit} bytes`);
  let text: string;
  try {
    text = await readFile(path, "utf8");
  } catch {
    fail(`cannot read ${name}`);
  }
  try {
    return JSON.parse(text) as unknown;
  } catch {
    fail(`${name} is not valid JSON`);
  }
}

export function git(root: string, args: string[]): string | null {
  const result = spawnSync("git", args, {
    cwd: root,
    encoding: "utf8",
    maxBuffer: 1_000_000,
    shell: false,
    env: {
      PATH: "/usr/bin:/bin",
      GIT_CONFIG_NOSYSTEM: "1",
      GIT_OPTIONAL_LOCKS: "0",
      GIT_TERMINAL_PROMPT: "0",
      HOME: "/nonexistent",
      LANG: "C",
      LC_ALL: "C",
    },
  });
  if (result.error || result.status !== 0 || typeof result.stdout !== "string") return null;
  return result.stdout;
}

export function parseNulSeparated(value: string | null): string[] {
  return value === null ? [] : value.split("\0").filter(Boolean);
}

export function parseGitRemote(value: string | null): { provider: string | null; repository: string | null; status: string } {
  if (!value) return { provider: null, repository: null, status: "not-configured" };
  const remote = value.trim();
  const ssh = /^git@([^:/\s]+):([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+?)(?:\.git)?$/.exec(remote);
  const https = /^https:\/\/([^/@\s]+)\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+?)(?:\.git)?$/.exec(remote);
  const match = ssh ?? https;
  if (!match) return { provider: null, repository: null, status: "not-supported" };
  const [, host, owner, repository] = match;
  if (host !== "github.com") return { provider: null, repository: null, status: "not-supported" };
  return { provider: "github", repository: `${owner}/${repository}`, status: "approval-required" };
}

