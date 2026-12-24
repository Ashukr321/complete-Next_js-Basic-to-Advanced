# 74. Forms with Server Actions

**Priority:** Core · **Video:** [5:55](https://www.youtube.com/watch?v=xWFbnrTap3M)

> **Remember:** Use a `"use server"` function in `<form action>` and read `formData.get("name")`.

## What is it?

Submitting a form directly to a server function, without an API route, `fetch` or `useState` for each input.

## How it works

```tsx
// app/products/new/page.tsx
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";

export default function NewProductPage() {
  async function createProduct(formData: FormData) {
    "use server";
    await requireAdmin(); // your own permission check

    const name = String(formData.get("name") ?? "").trim();
    const price = Number(formData.get("price"));
    if (!name || !(price > 0)) throw new Error("Invalid product");

    await db.product.create({ data: { name, price } });
    revalidatePath("/products");
    redirect("/products");
  }

  return (
    <form action={createProduct}>
      <label>
        Name <input name="name" required />
      </label>
      <label>
        Price <input name="price" type="number" min="0.01" step="0.01" required />
      </label>
      <button>Save</button>
    </form>
  );
}
```

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../diagrams/form-server-action-dark.svg">
  <img src="../diagrams/form-server-action-light.svg" alt="Flow of a form submitted to a Server Action" width="989">
</picture>

<details>
<summary>Text version</summary>

1. The user submits, and the browser sends the fields.
2. The function runs on the server with a `FormData` object.
3. The data is saved, the cached page is refreshed and the user is redirected.

</details>

- Inputs need a `name`, or their values are not sent.
- `formData.get()` returns a string, a `File` or `null`. Convert numbers yourself.
- Call `revalidatePath()` **before** `redirect()`, because `redirect()` throws and stops the function.
- In a Server Component, the form works even before JavaScript has loaded (**progressive enhancement**).

## Interview questions

**Q1. How does a form with a Server Action work?**

`<form action={fn}>` sends the fields in a POST request, and the function receives them as `FormData` on the server.

**Q2. What are the benefits over an API route and `fetch`?**

Less code, no manual endpoint, type-safe function calls, integrated revalidation, and it works without JavaScript.

**Q3. Are Server Actions secure by default?**

Next.js adds protections such as unguessable action ids and an origin check, but authentication, authorisation and validation are your job.

**Q4. A field arrives as `null`. What is the likely cause?**

The input has no `name` attribute or it is disabled.

**Q5. Why must `revalidatePath` come before `redirect`?**

`redirect` throws, so no code after it runs.

## Practice use case

**Contact form or "add product" page.** A complete feature in one or two files.

**Try it:** build this form with an array as storage first, then with a database.

---

[← Data Mutations](../11-server-actions-and-forms/73-data-mutations.md) · [Section](README.md) · [Pending State with useFormStatus →](../11-server-actions-and-forms/75-pending-state-useformstatus.md)
