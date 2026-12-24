# 77. Separating Server Actions

**Priority:** Next · **Video:** [3:33](https://www.youtube.com/watch?v=UiQpt9b_ei4)

> **Remember:** Put `"use server"` at the top of the file; client components can import from it.

## What is it?

Moving actions out of components into their own file, so that several components can use them.

## How it works

```ts
// app/products/actions.ts
"use server";

export async function createProduct(formData: FormData) { /* … */ }
export async function deleteProduct(id: string) { /* … */ }
```

| Placement | Server Component | Client Component |
|---|---|---|
| Inline, with `"use server"` in the function | Yes | **No** |
| Separate file, with `"use server"` at the top | Yes | Yes, by import |

When a client component imports an action, it receives only a **reference** that triggers a request. The function code stays on the server.

**Watch out:** every exported function in such a file is callable from outside, and exports must be async functions. Keep helpers such as `getAllUsers()` in a separate `server-only` file.

## Interview questions

**Q1. Can you define a Server Action inside a Client Component?**

No. Define it in a file with `"use server"` and import it, or pass it as a prop.

**Q2. What reaches the browser when you import an action?**

An id used to call it over the network, not the source code.

**Q3. What is the risk of putting a helper in a `"use server"` file?**

Exporting it creates a public endpoint, possibly without a permission check.

## Practice use case

**Shared product actions.** The admin table, the edit page and a quick-add dialog all use the same file.

**Try it:** move your inline action to `actions.ts` and call it from a client form.

---

[← Form Validation with useActionState](../11-server-actions-and-forms/76-form-validation-useactionstate.md) · [Section](README.md) · [useFormStatus vs useActionState →](../11-server-actions-and-forms/78-useformstatus-vs-useactionstate.md)
