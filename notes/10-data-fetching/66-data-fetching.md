# 66. Data Fetching

**Priority:** Skim · **Video:** [1:35](https://www.youtube.com/watch?v=DRsU93Lde2k)

> **Remember:** Prefer fetching on the server, close to where the data is used.

## What is it?

An overview of the options for getting data into a page.

## How it works

| Option | Use when |
|---|---|
| Server Component with `await` | Default for almost everything |
| Direct database query on the server | You own the database |
| Client fetching with a library | Polling, infinite scroll, live search |

**Fetch where you use it.** You do not need to load everything at the top and pass it down. Identical `fetch` GET calls within one render are executed once (**request memoization**). For database calls, wrap the function in React's `cache()`.

Do not confuse memoization, which lasts for one render, with the data cache, which lasts across requests.

## Interview questions

**Q1. What are the ways to fetch data in the App Router?**

In Server Components with `fetch` or an ORM, and in Client Components with an effect or a library such as TanStack Query or SWR.

**Q2. Why prefer the server?**

Secrets stay safe, it is closer to the data, there is no request after hydration, and less JavaScript is sent.

**Q3. Three components need the current user. Do you lift the fetch up?**

No need. Each calls the same function, and memoization or `cache()` runs it once.

## Practice use case

**Shop.** Product data is read on the server; the live search suggestions are fetched on the client.

**Try it:** list the data on one of your pages and choose an option for each.

---

[← Interleaving Server and Client Components](../09-server-and-client-composition/65-interleaving-server-and-client.md) · [Section](README.md) · [Fetching Data in Client Components →](../10-data-fetching/67-fetching-in-client-components.md)
