# 4. Navigation

| Done | # | Topic | Core concept to remember | Priority |
|---|---|---|---|---|
| [ ] | 19 | [Link Component](19-link-component.md) | Use `<Link href>` for internal links: no full reload, and it prefetches in production. | **Core** |
| [ ] | 20 | [Active Links](20-active-links.md) | Call `usePathname()` in a client component and compare it with the link's `href`. | Next |
| [ ] | 21 | [params and searchParams](21-params-and-searchparams.md) | `params` = path, `searchParams` = query. Await them in server pages; use `use()` in client pages. | **Core** |
| [ ] | 22 | [Navigating Programmatically](22-navigating-programmatically.md) | Client: `useRouter()` with push, replace and back. Server: `redirect()`. | Next |

**Section practice:** Build a navbar with active links and a filter stored in the URL.

[← All sections](../README.md)
