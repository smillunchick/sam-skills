# Supported repositories

Version one qualifies these repository classes:

- One JavaScript or TypeScript library, CLI, or service.
- JavaScript or TypeScript workspaces and monorepos.
- Python repositories with `pyproject.toml`, `setup.py`, or `requirements.txt`.
- Mixed JavaScript/TypeScript and Python workspaces.

Static discovery maps manifests, source languages, generated areas, deployment units, and shared controls. A workspace root and an application sharing a directory are one application. Service-only checks apply only where a service is discovered; a library skips them with a reason and no score penalty.

Other classes are reported as `unsupported`, not guessed. An unsupported report still binds Git identity and worktree fingerprint but has no speculative score.
