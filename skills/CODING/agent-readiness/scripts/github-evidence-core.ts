type JsonRecord = Record<string, unknown>;

const TRUSTED_GH_EXECUTABLE = "/usr/bin/gh";
const MAX_RESPONSE_BYTES = 65_536;
const REPOSITORY_NAME = /^[A-Za-z0-9_.-]+$/;
const SENSITIVE_FIELD = /token|secret|password|authorization|cookie|credential|private_key/i;
const ALLOWED_REPOSITORY_FIELDS = new Set(["archived", "default_branch", "has_discussions", "has_issues", "private", "visibility"]);

function fail(message: string): never {
  throw new Error(`agent-readiness GitHub adapter: ${message}`);
}

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function requiredString(value: unknown, name: string): string {
  if (typeof value !== "string" || value.length === 0) fail(`${name} must be a non-empty string`);
  return value;
}

export function createGitHubEvidenceRequest(input: JsonRecord): JsonRecord {
  const executable = requiredString(input.executable, "trusted executable");
  if (executable !== TRUSTED_GH_EXECUTABLE) fail("trusted executable must be the fixed /usr/bin/gh path");
  const host = requiredString(input.host, "host");
  if (host !== "github.com") fail("host must be exactly github.com");
  const owner = requiredString(input.owner, "owner");
  const repository = requiredString(input.repository, "repository");
  const approval = requiredString(input.approval, "approval");
  if (!REPOSITORY_NAME.test(owner) || !REPOSITORY_NAME.test(repository)) fail("repository binding is invalid");
  const endpoint = `/repos/${owner}/${repository}`;
  return {
    executable,
    arguments: ["api", "--method", "GET", "--hostname", host, endpoint],
    method: "GET",
    endpoint,
    shell: false,
    aliasesDisabled: true,
    pagersDisabled: true,
    promptsDisabled: true,
    pagination: { maximumPages: 1, perPage: 1 },
    environment: {
      GH_PAGER: "cat",
      GH_PROMPT_DISABLED: "1",
      NO_COLOR: "1",
      PAGER: "cat",
    },
    maxOutputBytes: MAX_RESPONSE_BYTES,
    approval,
    uploaded: false,
  };
}

export function parseGitHubEvidenceResponse(input: JsonRecord): JsonRecord {
  const endpoint = requiredString(input.endpoint, "endpoint");
  if (!/^\/repos\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(endpoint)) fail("endpoint is not allowlisted");
  const body = requiredString(input.body, "response body");
  if (Buffer.byteLength(body) > MAX_RESPONSE_BYTES) fail("response exceeds bounded output limit");
  let parsed: unknown;
  try {
    parsed = JSON.parse(body) as unknown;
  } catch {
    fail("response is not valid JSON");
  }
  if (!isRecord(parsed)) fail("response must be an object");
  const result: JsonRecord = {};
  for (const [key, value] of Object.entries(parsed)) {
    if (SENSITIVE_FIELD.test(key) || !ALLOWED_REPOSITORY_FIELDS.has(key)) fail(`response field ${key} is not allowlisted or is sensitive`);
    if (typeof value !== "boolean" && typeof value !== "string" && value !== null) fail(`response field ${key} has an invalid type`);
    result[key] = value;
  }
  return result;
}
