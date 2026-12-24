# 5. Special files: templates, loading, errors

| Done | # | Topic | Core concept to remember | Priority |
|---|---|---|---|---|
| [ ] | 23 | [Templates](23-templates.md) | `template.tsx` gets a new instance on navigation, so state resets; a layout keeps it. | Skim |
| [ ] | 24 | [Loading UI](24-loading-ui.md) | `loading.tsx` automatically wraps the page in a Suspense boundary. | Next |
| [ ] | 25 | [Error Handling](25-error-handling.md) | `error.tsx` is an error boundary for its segment and must be a client component. | **Core** |
| [ ] | 26 | [Recovering from Errors](26-recovering-from-errors.md) | Re-render the failed segment from a button: `reset()` in v15; prefer `retry()` from v16.3. | Next |
| [ ] | 27 | [Handling Errors in Nested Routes](27-errors-in-nested-routes.md) | Errors bubble to the nearest parent `error.tsx`; placement sets how much UI is lost. | Skim |
| [ ] | 28 | [Handling Errors in Layouts](28-errors-in-layouts.md) | `error.tsx` cannot catch its own segment's layout error; put it in the parent segment. | Skim |
| [ ] | 29 | [Handling Global Errors](29-global-errors.md) | `global-error.tsx` replaces the root layout, so it needs its own `<html>` and `<body>`. | Skim |

**Section practice:** Add `loading.tsx` and `error.tsx` to one route, then force both to appear.

[← All sections](../README.md)
