# 12. Private Folders

**Priority:** Skim · **Video:** [2:49](https://www.youtube.com/watch?v=nJjs3wrji5s)

> **Remember:** Prefix a folder with an underscore: `_components` never becomes a URL.

## What is it?

A folder starting with `_` is ignored by the router, together with everything inside it, even a `page.tsx`.

## How it works

```text
app/dashboard/
├─ _components/Chart.tsx
├─ _lib/queries.ts
└─ page.tsx
```

It is optional, since normal files are not routable anyway. It makes intent clear, groups internal files together in the editor, and avoids clashes with future special file names.

If you truly need a URL that starts with an underscore, name the folder `%5Fname`.

## Interview questions

**Q1. What does `_folder` do in the App Router?**

It opts the folder and its children out of routing.

**Q2. How does it differ from `(folder)`?**

`_folder` contains no routes at all. `(folder)` contains routes but is left out of the URL.

**Q3. Does a private folder protect code from users?**

No. It only affects routing. It is not a security feature.

## Practice use case

**Admin panel.** Tables, filters and query helpers used only by admin pages go in `app/admin/_components` and `app/admin/_lib`.

**Try it:** put a `page.tsx` in `_lib` and confirm that `/_lib` returns 404.

---

[← File Colocation](../02-routing-fundamentals/11-file-colocation.md) · [Section](README.md) · [Route Groups →](../02-routing-fundamentals/13-route-groups.md)
