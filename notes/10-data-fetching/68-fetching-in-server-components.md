# 68. Fetching Data in Server Components

**Priority:** Core · **Video:** [4:21](https://www.youtube.com/watch?v=WKfPctdIDek)

> **Remember:** An `async` component plus `await fetch()`. No effect, no state, and secrets stay on the server.

## What is it?

The default approach in the App Router. The component itself is `async` and awaits its data.

## How it works

```tsx
// app/users/page.tsx
type User = { id: number; name: string };

export default async function UsersPage() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  if (!res.ok) throw new Error("Could not load users"); // goes to error.tsx
  const users: User[] = await res.json();

  return <ul>{users.map((u) => <li key={u.id}>{u.name}</li>)}</ul>;
}
```

**Caching options for `fetch` in v15**

| Code | Behaviour |
|---|---|
| `fetch(url)` | Not cached across requests |
| `{ cache: "force-cache" }` | Cached |
| `{ cache: "no-store" }` | Always fresh; makes the route dynamic |
| `{ next: { revalidate: 60 } }` | Cached and refreshed in the background |
| `{ next: { tags: ["users"] } }` | Labels a cached entry so that `revalidateTag` can refresh it |

**Watch out:**
- `fetch` does not throw on 404 or 500. Check `res.ok`.
- `fetch(url)` in an otherwise static page still runs only at build time (lecture 54).

## Interview questions

**Q1. How do you fetch data in a Server Component?**

Make the component async and await `fetch` or a database call directly in it.

**Q2. What are the advantages over `useEffect`?**

No loading or error state to manage, no request after hydration, secrets stay on the server and content is in the HTML.

**Q3. Is `fetch` cached by default?**

It was in v14. In v15 it is not. Either way, identical GET calls in one render are memoized.

**Q4. What is the difference between request memoization and the data cache?**

Memoization removes duplicates within one render. The data cache keeps results across requests and users until revalidated.

**Q5. Can a Client Component be async?**

No. Pass it data as props, or pass a Promise and read it with `use()`.

## Practice use case

**Product catalogue.** The server calls the inventory service with a private key and sends ready HTML.

**Try it:** build the users page and add `loading.tsx` and `error.tsx`.

---

[← Fetching Data in Client Components](../10-data-fetching/67-fetching-in-client-components.md) · [Section](README.md) · [Loading and Error States →](../10-data-fetching/69-loading-and-error-states.md)
