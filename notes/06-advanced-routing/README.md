# 6. Advanced routing

| Done | # | Topic | Core concept to remember | Priority |
|---|---|---|---|---|
| [ ] | 30 | [Parallel Routes](30-parallel-routes.md) | `@slot` folders become layout props; each can load and fail independently. | Next |
| [ ] | 31 | [Unmatched Routes](31-unmatched-routes.md) | `default.tsx` is the fallback on a hard reload. Next.js 16 requires it for every slot. | Skim |
| [ ] | 32 | [Conditional Routes](32-conditional-routes.md) | The layout returns, for example, the login slot or the dashboard slot. | Skim |
| [ ] | 33 | [Intercepting Routes](33-intercepting-routes.md) | `(.)` same level, `(..)` one level up, `(...)` from root. A hard reload shows the full page. | Skim |
| [ ] | 34 | [Parallel Intercepting Routes](34-parallel-intercepting-routes.md) | An `@modal` slot plus an intercepting route gives a shareable, refresh-safe modal. | Skim |

**Section practice:** Sketch the folders for a photo modal. Skip building it on the first pass.

[← All sections](../README.md)
