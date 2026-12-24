# 14. Layouts

**Priority:** Core · **Video:** [4:30](https://www.youtube.com/watch?v=NK-8a8EzWrU)

> **Remember:** `layout.tsx` takes `children` and stays mounted on navigation. The root layout needs `<html>` and `<body>`.

## What is it?

A layout is **UI shared between pages**, such as a navbar, sidebar or footer.

## How it works

```tsx
// app/layout.tsx: the root layout, required
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header>My shop</header>
        {children}
        <footer>© My shop</footer>
      </body>
    </html>
  );
}
```

When the user moves between two pages under the same layout, only `children` changes. The layout is not re-rendered, so its state, scroll position and inputs survive. This is called **partial rendering**.

**Watch out:**
- Layouts do **not** receive `searchParams`, because they do not re-render on navigation and the value would go stale. Read it in the page, or with `useSearchParams()` in a client component.
- For the same reason, an auth check placed only in a layout does not run again on every navigation. Check where data is read.

## Interview questions

**Q1. What is a layout and how is it different from a page?**

A layout wraps many routes through `children` and persists. A page is the content of one URL and changes on navigation.

**Q2. What must the root layout contain?**

`<html>` and `<body>`. It is the only required layout.

**Q3. What happens to layout state on navigation?**

It is kept, because the layout stays mounted. Use `template.tsx` if you need a reset.

**Q4. Why can a layout not read `searchParams`?**

It does not re-render when only the query changes, so it could show old values.

**Q5. Can a layout fetch data? How do you share it with the page?**

Yes, it can be `async`. You cannot pass props to `children`, so call the same function in both; identical `fetch` calls are deduplicated in one render, and `cache()` does that for database calls.

**Q6. Is a layout a safe place for an auth check?**

Not as the only one. It does not re-run on client navigation between its children.

## Practice use case

**Music app.** The player bar lives in the root layout, so the song keeps playing while the user moves between albums.

**Try it:** put a client counter in a layout, navigate between two child pages and see that the count stays.

---

[← Route Groups](../02-routing-fundamentals/13-route-groups.md) · [Section](README.md) · [Nested Layouts →](../03-layouts-and-metadata/15-nested-layouts.md)
