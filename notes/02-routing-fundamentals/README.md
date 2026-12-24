# 2. Routing fundamentals

| Done | # | Topic | Core concept to remember | Priority |
|---|---|---|---|---|
| [ ] | 5 | [Routing](05-routing.md) | Folder = URL segment. A route is public only when the folder contains `page.tsx`. | **Core** |
| [ ] | 6 | [Nested Routes](06-nested-routes.md) | Nested folders give nested URLs: `app/blog/first/page.tsx` is `/blog/first`. | Next |
| [ ] | 7 | [Dynamic Routes](07-dynamic-routes.md) | Create a `[id]` folder and read it with `const { id } = await params`, because `params` is a Promise. | **Core** |
| [ ] | 8 | [Nested Dynamic Routes](08-nested-dynamic-routes.md) | `products/[productId]/reviews/[reviewId]` gives both values in `params`. | Next |
| [ ] | 9 | [Catch all Segments](09-catch-all-segments.md) | `[...slug]` returns an array; `[[...slug]]` also matches the bare parent URL. | Next |
| [ ] | 10 | [Not Found Page](10-not-found-page.md) | `not-found.tsx` is the UI; call `notFound()` to trigger it when data is missing. | Next |
| [ ] | 11 | [File Colocation](11-file-colocation.md) | Files in `app/` are not routable unless they are `page` or `route` files. | Skim |
| [ ] | 12 | [Private Folders](12-private-folders.md) | Prefix a folder with an underscore: `_components` never becomes a URL. | Skim |
| [ ] | 13 | [Route Groups](13-route-groups.md) | A folder in parentheses, such as `(auth)`, groups routes and is left out of the URL. | Next |

**Section practice:** Build `/products`, `/products/[id]` and a `/docs/[...slug]` page.

[← All sections](../README.md)
