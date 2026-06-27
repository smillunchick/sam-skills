# Security and Privacy Gates

Use for production public sites, forms, auth, payments, analytics, personalization, AI, or any third-party integration.

## Security headers / browser policy
- HTTPS enforced.
- CSP plan for scripts/styles/images/connect/frame.
- `X-Content-Type-Options`.
- `Referrer-Policy`.
- `Permissions-Policy`.
- Clickjacking protection via CSP/frame ancestors where relevant.

## Forms and data handling
- PII inventory for every form/API.
- Server-side validation.
- Spam/rate-limit protection.
- CSRF protection where relevant.
- Clear success/error behavior.
- Retention and deletion expectations.

## Auth/session if relevant
- HttpOnly secure cookies where appropriate.
- Token storage policy.
- Session expiry/refresh.
- Permission/role model.
- Unauthorized/forbidden states.

## Third parties
- Inventory analytics/chat/tag manager/widgets.
- Data shared with each provider.
- Consent requirements.
- Loading/performance impact.
- Failure behavior if blocked.

## AI/privacy if relevant
- Data sent to AI APIs.
- Prompt/log retention.
- User consent and disclosure.
- Human review for high-stakes outputs.
- Prompt injection / tool-call guardrails if agents act.

## Evidence
```md
## Security/Privacy Evidence
- Headers/CSP:
- Forms/PII:
- Auth/session:
- Third parties:
- Consent/privacy:
- AI data handling:
- Remaining risks:
```
