# Remote evidence

Remote evidence is optional and read-only. No default command contacts a remote host.

Version one supports only an exactly bound GitHub repository. A future approved observation must use the fixed `/usr/bin/gh` executable, `gh api --method GET`, exact `github.com` host and owner/repository values, no shell, disabled aliases, pagers, and prompts, one bounded page, a minimal environment, and allowlisted response fields. The adapter contract rejects repository substitution, non-GET methods, redirects, sensitive fields, malformed JSON, and oversized output.

No configured remote means remote-only criteria are `skipped`. A configured unsupported host, missing authentication, denied repository, expired observation, or unavailable approved evidence means the criterion is `unknown` or `stale`. These statuses never add score and required enforcement caps the affected pillar. Reports record provider, repository binding, permission scope when collected, observation time, and response digest; they never upload report content, source, or repository metadata.
