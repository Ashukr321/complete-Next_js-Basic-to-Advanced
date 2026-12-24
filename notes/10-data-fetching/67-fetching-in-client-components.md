# 67. Fetching Data in Client Components

**Priority:** Skim · **Video:** [4:12](https://www.youtube.com/watch?v=7Kz4--kCBP0)

> **Remember:** Needs manual loading and error state; use it only when the client truly must fetch.

## What is it?

The traditional React approach: render first, then load data in an effect.

## How it works

```tsx
"use client";
import { useEffect, useState } from "react";

type User = { id: number; name: string };

export function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/users", { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error("Could not load users");
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setError(err.message);
        setLoading(false);
      });
    return () => controller.abort();
  }, []);

  if (loading) return <p>Loading…</p>;
  if (error) return <p role="alert">{error}</p>;
  return <ul>{users.map((u) => <li key={u.id}>{u.name}</li>)}</ul>;
}
```

That is a lot of code for one list. If you need client fetching often, a library adds caching, retries and deduplication.

## Interview questions

**Q1. What are the drawbacks of fetching in `useEffect`?**

It starts after the JavaScript loads, needs manual states, has no cache, and can create waterfalls and race conditions.

**Q2. What is a race condition here and how do you avoid it?**

An older response arrives after a newer one and overwrites it. Abort the previous request in the cleanup function.

**Q3. Why does the effect run twice in development?**

React Strict Mode mounts components twice to reveal missing cleanup.

**Q4. When is client fetching right?**

For data that depends on ongoing interaction, such as search as you type, polling or infinite scroll.

## Practice use case

**Live score or stock ticker.** The value refreshes every few seconds while the page is open.

**Try it:** build this list, then rewrite it as a Server Component and compare the line count.

---

[← Data Fetching](../10-data-fetching/66-data-fetching.md) · [Section](README.md) · [Fetching Data in Server Components →](../10-data-fetching/68-fetching-in-server-components.md)
