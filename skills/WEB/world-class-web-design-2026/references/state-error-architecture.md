# State and Error Architecture

Use for apps, forms, search, ecommerce, AI, dashboards, data-driven pages, and any interactive public site.

## Required state inventory
For every flow/component, define:
- Default.
- Loading.
- Empty.
- Partial data.
- Error.
- Permission denied.
- Offline/degraded.
- Dirty/unsaved.
- Saving/submitting.
- Success/confirmation.
- Disabled/unavailable.

## Error taxonomy
- User-correctable validation error.
- System/network error.
- Permission/auth error.
- Rate-limit/capacity error.
- Conflict/stale data error.
- Destructive action warning.
- AI uncertainty/refusal/tool failure if relevant.

## Interaction policies
- Retry when possible.
- Undo for reversible destructive changes.
- Confirm irreversible actions.
- Preserve user input on error.
- Announce async status accessibly.
- Show progress for long-running jobs.
- Avoid dead ends: always provide next step.

## Evidence
```md
## State/Error Architecture
- Flow/component:
- States covered:
- Error taxonomy:
- Retry/undo/confirmation:
- Accessible announcements:
- Remaining unhandled states:
```
