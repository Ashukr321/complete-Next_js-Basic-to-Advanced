# 15. Nested Layouts

**Priority:** Next · **Video:** [3:57](https://www.youtube.com/watch?v=TzF2RKFjRyk)

> **Remember:** A layout wraps every route below its folder, inside the parent layout.

## What is it?

A layout for one section of the app, placed in that section's folder.

## How it works

```tsx
// app/dashboard/layout.tsx: no <html> or <body> here
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex">
      <Sidebar />
      <main>{children}</main>
    </div>
  );
}
```

For `/dashboard/settings` the tree is:

```text
RootLayout
└─ DashboardLayout
   └─ SettingsPage
```

Nested layouts **add to** the parent layout; they never replace it.

## Interview questions

**Q1. How do nested layouts combine?**

From the outside in: the parent layout receives the child layout as its `children`.

**Q2. How do you make one route skip a parent layout?**

You cannot opt out from inside. Restructure with route groups so the route is not under that layout.

**Q3. When moving from `/dashboard/a` to `/dashboard/b`, what re-renders?**

Only the page. The root and dashboard layouts stay mounted.

## Practice use case

**Admin dashboard.** The site header comes from the root layout and the sidebar from the dashboard layout, which only `/dashboard/*` gets.

**Try it:** add a second-level layout with tabs for `/dashboard/settings/*`.

---

[← Layouts](../03-layouts-and-metadata/14-layouts.md) · [Section](README.md) · [Multiple Root Layouts →](../03-layouts-and-metadata/16-multiple-root-layouts.md)
