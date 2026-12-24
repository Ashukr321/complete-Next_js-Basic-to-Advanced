# 32. Conditional Routes

**Priority:** Skim · **Video:** [2:43](https://www.youtube.com/watch?v=P-_P3J11_bE)

> **Remember:** The layout returns, for example, the login slot or the dashboard slot.

## What is it?

Using parallel routes to choose *which* slot to show, based on a condition such as login state or role. The URL stays the same.

## How it works

```tsx
// app/dashboard/layout.tsx
export default async function Layout({
  children,
  login,
}: {
  children: React.ReactNode;
  login: React.ReactNode;
}) {
  const session = await getSession();
  return session ? children : login;
}
```

**Watch out:** this is a display choice, not protection. The layout does not re-run on every navigation, so each slot must still check permission where it reads its data.

## Interview questions

**Q1. How can one URL show different pages by role?**

Create `@admin` and `@user` slots and let the layout return one after checking the role on the server.

**Q2. What is the alternative, and when is it better?**

Redirect to `/login`. It is clearer when login should have its own URL and history entry.

**Q3. Is choosing a slot in the layout enough for security?**

No. Authorisation belongs next to the data access.

## Practice use case

**Shop back office.** At `/dashboard`, managers see sales totals and packers see the packing queue.

**Try it:** use a hard-coded `isLoggedIn` value to switch between a login slot and the dashboard.

---

[← Unmatched Routes](../06-advanced-routing/31-unmatched-routes.md) · [Section](README.md) · [Intercepting Routes →](../06-advanced-routing/33-intercepting-routes.md)
