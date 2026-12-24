# 60. Server-only Code

**Priority:** Next · **Video:** [5:09](https://www.youtube.com/watch?v=BmcGheLzzT0)

> **Remember:** `import "server-only"` makes the build fail if a client component imports the file.

## What is it?

Protection against using a server file in the browser by accident, for example one that reads a database or an API key.

## How it works

```ts
// src/lib/payments.ts
import "server-only";

export async function getPayments() {
  const res = await fetch("https://api.example.com/payments", {
    headers: { Authorization: `Bearer ${process.env.PAYMENT_KEY}` },
  });
  if (!res.ok) throw new Error("Payments request failed");
  return res.json();
}
```

If a client component imports this file, the build stops with a clear error.

**Environment variables:** only names starting with `NEXT_PUBLIC_` reach the browser. Other variables are replaced by an empty value in client code, so without `server-only` the function would fail silently.

**Watch out:** `server-only` protects *code*, not *data*. Values you pass as props to a client component are still visible.

## Interview questions

**Q1. What does the `server-only` package do?**

It causes a build error when a module is imported into client code.

**Q2. What is the difference between `server-only` and `"use server"`?**

`server-only` forbids client imports. `"use server"` does the opposite: it creates functions the client **can** call over the network.

**Q3. What happens to `process.env.SECRET` in a client component?**

It is not included in the bundle, so it is undefined. Only `NEXT_PUBLIC_` variables are inlined.

**Q4. What is a data access layer?**

A set of server-only functions that read data, check permission and return only the needed fields.

## Practice use case

**Payment or admin modules.** Mark every file in `src/lib/db` as server-only, so a wrong import is caught before release.

**Try it:** import such a file into a client component and read the build error.

---

[← Server and Client Composition Patterns](../09-server-and-client-composition/59-composition-patterns.md) · [Section](README.md) · [Third Party Packages →](../09-server-and-client-composition/61-third-party-packages.md)
