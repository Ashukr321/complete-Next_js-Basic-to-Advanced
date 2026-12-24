# 51. React Server Components

**Priority:** Core · **Video:** [6:36](https://www.youtube.com/watch?v=Nnr6w8vamUo)

> **Remember:** Server Components run only on the server and add no component JS to the bundle.

## What is it?

React Server Components (RSC) are an architecture that splits components by **where they run**. Server Components run on the server and send only their *result*. Client Components also send their code, because the browser needs it.

## How it works

```tsx
import { marked } from "marked"; // stays on the server

export default async function Article({ id }: { id: string }) {
  const post = await db.post.findUnique({ where: { id } });
  if (!post) return null;
  return <div dangerouslySetInnerHTML={{ __html: marked.parse(post.body) }} />;
}
```

(Only do this with trusted or sanitised content.)

Benefits:
- **Smaller bundles:** the component and its libraries are not sent.
- **Direct data access:** database, files and internal services.
- **Security:** keys and tokens stay on the server.
- **Less waiting:** data is fetched near its source, not after hydration.
- **Caching:** the result can be reused across users.

**RSC is not SSR.** SSR turns components into HTML for the first load, and normally hydrates them later. RSC decides which components *never* reach the browser. Next.js uses both together.

## Interview questions

**Q1. What are React Server Components?**

Components that execute only on the server, can access backend resources, and send rendered output without their JavaScript.

**Q2. What is the difference between RSC and SSR?**

SSR is about when HTML is produced; its components still ship JavaScript and hydrate. Server Components are never hydrated and do not ship their code.

**Q3. What can a Server Component not do?**

Use state, effects, event handlers, browser APIs or React context.

**Q4. How do they reduce bundle size?**

The component and its server-only dependencies, such as a Markdown parser, are never downloaded.

**Q5. Are Server Components "zero JavaScript" pages?**

No. The React and Next.js runtime and your Client Components are still loaded.

## Practice use case

**Documentation site.** The Markdown parser and syntax highlighter run on the server, so readers receive only formatted output.

**Try it:** add `console.log` to a Server and a Client Component and note where each prints.

---

[← Suspense SSR](../08-rendering/50-suspense-ssr.md) · [Section](README.md) · [Server and Client Components →](../08-rendering/52-server-and-client-components.md)
