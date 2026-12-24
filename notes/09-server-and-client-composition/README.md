# 9. Server and client composition

| Done | # | Topic | Core concept to remember | Priority |
|---|---|---|---|---|
| [ ] | 59 | [Server and Client Composition Patterns](59-composition-patterns.md) | Server: data, secrets, heavy libraries. Client: interaction. | Skim |
| [ ] | 60 | [Server-only Code](60-server-only-code.md) | `import "server-only"` makes the build fail if a client component imports the file. | Next |
| [ ] | 61 | [Third Party Packages](61-third-party-packages.md) | Wrap the library component in your own `"use client"` file. | Next |
| [ ] | 62 | [Context Providers](62-context-providers.md) | Context needs a client component: make a provider and pass `children` through it. | Next |
| [ ] | 63 | [Client-only Code](63-client-only-code.md) | `import "client-only"` is for code that uses `window`, `localStorage` and similar. | Skim |
| [ ] | 64 | [Client Component Placement](64-client-component-placement.md) | Everything a client file imports becomes client code, so push `"use client"` to the leaves. | Next |
| [ ] | 65 | [Interleaving Server and Client Components](65-interleaving-server-and-client.md) | A client component cannot import a server one, but can receive it as `children` or props. | **Core** |

**Section practice:** Put a server component inside a client one by passing it as children.

[← All sections](../README.md)
