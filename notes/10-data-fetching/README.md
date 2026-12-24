# 10. Data fetching

| Done | # | Topic | Core concept to remember | Priority |
|---|---|---|---|---|
| [ ] | 66 | [Data Fetching](66-data-fetching.md) | Prefer fetching on the server, close to where the data is used. | Skim |
| [ ] | 67 | [Fetching Data in Client Components](67-fetching-in-client-components.md) | Needs manual loading and error state; use it only when the client truly must fetch. | Skim |
| [ ] | 68 | [Fetching Data in Server Components](68-fetching-in-server-components.md) | An `async` component plus `await fetch()`. No effect, no state, and secrets stay on the server. | **Core** |
| [ ] | 69 | [Loading and Error States](69-loading-and-error-states.md) | Reuse `loading.tsx` and `error.tsx` instead of `isLoading` flags. | Next |
| [ ] | 70 | [Sequential Data Fetching](70-sequential-data-fetching.md) | Dependent requests form a waterfall; stream the dependent part with Suspense. | Next |
| [ ] | 71 | [Parallel Data Fetching](71-parallel-data-fetching.md) | Start all requests, then `await Promise.all([...])`. | Next |
| [ ] | 72 | [Fetching from a Database](72-fetching-from-a-database.md) | Server Components can query the database directly, for example through an ORM. | Next |

**Section practice:** Fetch two APIs in parallel and stream the slower one.

[← All sections](../README.md)
