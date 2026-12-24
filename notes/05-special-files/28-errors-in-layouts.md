# 28. Handling Errors in Layouts

**Priority:** Skim · **Video:** [2:13](https://www.youtube.com/watch?v=-OAVelXX5sE)

> **Remember:** `error.tsx` cannot catch its own segment's layout error; put it in the parent segment.

## What is it?

A special case: what happens when `layout.tsx` itself throws.

## How it works

```text
app/
├─ error.tsx           ← catches the dashboard layout error
└─ dashboard/
   ├─ layout.tsx       ← throws
   ├─ error.tsx        ← does NOT catch it
   └─ page.tsx
```

The reason is the order of nesting. The layout is **outside** the error boundary of its own segment:

```tsx
<DashboardLayout>
  <ErrorBoundary fallback={<DashboardError />}>
    <Page />
  </ErrorBoundary>
</DashboardLayout>
```

## Interview questions

**Q1. Why does `dashboard/error.tsx` not catch an error in `dashboard/layout.tsx`?**

The layout wraps the boundary, and a boundary catches only errors below it.

**Q2. Where should the error file go?**

In the parent segment.

**Q3. What about the root layout, which has no parent?**

Use `global-error.tsx`.

**Q4. How do you reduce this risk?**

Keep layouts simple. Put risky data fetching in a child component with its own boundary.

## Practice use case

**Sidebar that loads the user's teams.** If that call fails inside the layout, the entire section is lost. Catch it in the parent, or isolate the team list.

**Try it:** throw in a nested layout and move `error.tsx` up until it is caught.

---

[← Handling Errors in Nested Routes](../05-special-files/27-errors-in-nested-routes.md) · [Section](README.md) · [Handling Global Errors →](../05-special-files/29-global-errors.md)
