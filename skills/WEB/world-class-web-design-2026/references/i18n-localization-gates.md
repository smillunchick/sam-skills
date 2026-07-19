# I18n and Localization Gates

Use when a site may serve multiple languages, countries, currencies, RTL users, or global audiences. Mark N/A only with reason.

## Architecture decisions
- Locale routing: subpath, subdomain, domain, parameter, or app setting.
- Translation source and workflow.
- Fallback locale behavior.
- CMS fields per locale.
- Localized metadata and schema.
- Hreflang strategy for public pages.

## UI requirements
- Text expansion tolerance.
- RTL layout support if relevant.
- Date/time/number/currency formatting.
- Address/phone/name formats.
- Unit conversion.
- Language switcher placement and semantics.
- Font coverage for target scripts.

## Content/media requirements
- Localized images/screenshots if needed.
- Alt text translations.
- Captions/transcripts translations.
- Legal/privacy text per region.

## Testing
- Pseudolocalization if available.
- RTL screenshot check if relevant.
- Locale route/canonical/hreflang validation.
- Form validation for localized formats.

## Evidence
```md
## I18n/Localization Plan
- Locales/routes:
- Translation workflow:
- RTL/text expansion:
- Formatting:
- Metadata/hreflang:
- Testing:
- Deferred risks:
```
