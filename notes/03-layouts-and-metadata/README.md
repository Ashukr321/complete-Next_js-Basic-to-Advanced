# 3. Layouts and metadata

| Done | # | Topic | Core concept to remember | Priority |
|---|---|---|---|---|
| [ ] | 14 | [Layouts](14-layouts.md) | `layout.tsx` takes `children` and stays mounted on navigation. The root layout needs `<html>` and `<body>`. | **Core** |
| [ ] | 15 | [Nested Layouts](15-nested-layouts.md) | A layout wraps every route below its folder, inside the parent layout. | Next |
| [ ] | 16 | [Multiple Root Layouts](16-multiple-root-layouts.md) | Use route groups, each with its own root layout, for areas such as marketing and auth. | Skim |
| [ ] | 17 | [Routing Metadata](17-routing-metadata.md) | Static: `export const metadata`. Dynamic: `generateMetadata()`. Neither works from client components. | Next |
| [ ] | 18 | [title Metadata](18-title-metadata.md) | `default` = fallback, `template` = `%s \| Site`, `absolute` = ignore the template. | Skim |

**Section practice:** Give a dashboard its own layout and a dynamic page title.

[← All sections](../README.md)
