# 30. Parallel Routes

**Priority:** Next · **Video:** [8:34](https://www.youtube.com/watch?v=697kNwfU-4M)

> **Remember:** `@slot` folders become layout props; each can load and fail independently.

## What is it?

Showing several pages at the same time inside one layout. Each area is a **slot**: a folder whose name starts with `@`.

## How it works

```text
app/dashboard/
├─ layout.tsx
├─ page.tsx                  → children
├─ @revenue/page.tsx         → revenue
└─ @notifications/page.tsx   → notifications
```

```tsx
// app/dashboard/layout.tsx
export default function Layout({
  children,
  revenue,
  notifications,
}: {
  children: React.ReactNode;
  revenue: React.ReactNode;
  notifications: React.ReactNode;
}) {
  return (
    <>
      {children}
      {revenue}
      {notifications}
    </>
  );
}
```

- Slots do **not** change the URL. All of this is `/dashboard`.
- `children` is itself an implicit slot.
- Each slot can have its own `loading.tsx`, `error.tsx` and sub-pages.

## Interview questions

**Q1. What are parallel routes?**

Named slots that let one layout render several pages at once, each with its own loading and error state and navigation.

**Q2. Why not just import three components into the page?**

Components are fine for simple cases. Slots add per-area `loading` and `error` files and independent sub-navigation inside each area.

**Q3. Does `@revenue` appear in the URL?**

No.

**Q4. What is `children` in relation to slots?**

An implicit slot; `app/dashboard/page.tsx` equals `app/dashboard/@children/page.tsx`.

## Practice use case

**Operations dashboard.** Revenue, users and notifications come from three services. A slow one shows its own skeleton and a broken one its own error, while the third works.

**Try it:** build the dashboard above, delay one slot and throw in another.

---

[← Handling Global Errors](../05-special-files/29-global-errors.md) · [Section](README.md) · [Unmatched Routes →](../06-advanced-routing/31-unmatched-routes.md)
