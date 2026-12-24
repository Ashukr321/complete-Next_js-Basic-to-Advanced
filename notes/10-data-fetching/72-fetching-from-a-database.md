# 72. Fetching from a Database

**Priority:** Next · **Video:** [6:33](https://www.youtube.com/watch?v=IUeSwzvz9i4)

> **Remember:** Server Components can query the database directly, for example through an ORM.

## What is it?

Because Server Components run on the server, they do not need an API in between. An **ORM** such as Prisma or Drizzle lets you write typed queries.

## How it works

```ts
// src/lib/db.ts
import "server-only";
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };
export const db = globalForPrisma.prisma ?? new PrismaClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;
```

(Import path and constructor options depend on your Prisma version; follow its setup guide.)

```tsx
// app/products/page.tsx
import { db } from "@/lib/db";

export const dynamic = "force-dynamic"; // otherwise fixed at build time

export default async function ProductsPage() {
  const products = await db.product.findMany({
    select: { id: true, name: true, price: true },
    take: 50,
  });
  return <ul>{products.map((p) => <li key={p.id}>{p.name}</li>)}</ul>;
}
```

The global variable prevents hot reload from opening a new connection pool on each edit.

**Watch out:** a page with only a database query and no request-time API is pre-rendered at build. New rows will not appear until you revalidate or make the route dynamic.

## Interview questions

**Q1. Do you need an API route to read your database?**

Not for your own pages. You need one only for external clients.

**Q2. Is it safe to query a database in a component?**

Yes, in Server Components, since the code never reaches the browser. Still check permission and select only needed fields.

**Q3. Why store the Prisma client on `globalThis` in development?**

Hot reload runs modules again, and each new client would open more connections until the limit is reached.

**Q4. What is the problem with databases on serverless hosting?**

Many short-lived instances each open connections. Use a connection pooler.

**Q5. How do you deduplicate a query used by both the page and `generateMetadata`?**

Wrap the query function in React's `cache()`.

## Practice use case

**Inventory system.** The product table is read directly from the database, with no `/api/products` endpoint to write and maintain.

**Try it:** set up SQLite with an ORM and list products from it.

---

[← Parallel Data Fetching](../10-data-fetching/71-parallel-data-fetching.md) · [Section](README.md) · [Data Mutations →](../11-server-actions-and-forms/73-data-mutations.md)
