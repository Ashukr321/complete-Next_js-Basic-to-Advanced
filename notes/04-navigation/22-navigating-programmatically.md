# 22. Navigating Programmatically

**Priority:** Next · **Video:** [4:01](https://www.youtube.com/watch?v=Z9P6UveWGKc)

> **Remember:** Client: `useRouter()` with push, replace and back. Server: `redirect()`.

## What is it?

Navigation started by code instead of a click on a link, for example after a login or a payment.

## How it works

```tsx
"use client";
import { useRouter } from "next/navigation"; // not "next/router"

export function CheckoutButton() {
  const router = useRouter();
  async function handleClick() {
    const res = await fetch("/api/orders", { method: "POST" });
    if (res.ok) router.push("/order-complete");
  }
  return <button onClick={handleClick}>Place order</button>;
}
```

| Method | Effect |
|---|---|
| `push(url)` | Go there and add a history entry |
| `replace(url)` | Go there without a history entry |
| `back()` / `forward()` | Move through history |
| `refresh()` | Re-render the route's server components, keep client state |

```tsx
// Server Component or Server Action
import { redirect } from "next/navigation";

if (!session) redirect("/login");
```

**Watch out:** `redirect()` works by throwing, so call it **outside** `try/catch`. Import `useRouter` from `next/navigation`; `next/router` belongs to the Pages Router.

## Interview questions

**Q1. `<Link>` or `useRouter()`: how do you choose?**

Use `<Link>` for anything the user clicks to navigate, because it prefetches and is accessible. Use the router when navigation follows some logic.

**Q2. What is the difference between `redirect()` and `router.push()`?**

`redirect()` is for server code and throws to stop rendering. `router.push()` runs in browser event handlers.

**Q3. Why does `redirect()` inside `try/catch` fail?**

It throws a special error that your `catch` intercepts. Call it after the block.

**Q4. Why use `replace` after login?**

So the Back button does not return the user to the login form.

**Q5. When do you need `router.refresh()`?**

After changing data through an API call from the client, to get fresh server-rendered output.

## Practice use case

**Checkout.** After payment, `replace("/order-complete")` stops the user going back to a paid checkout page.

**Try it:** build a login form that replaces the route on success and a page that redirects guests on the server.

---

[← params and searchParams](../04-navigation/21-params-and-searchparams.md) · [Section](README.md) · [Templates →](../05-special-files/23-templates.md)
