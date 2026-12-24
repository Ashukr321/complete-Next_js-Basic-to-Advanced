# 73. Data Mutations

**Priority:** Skim · **Video:** [3:13](https://www.youtube.com/watch?v=F8DB4LM1dME)

> **Remember:** Server Actions replace the "form, API route, fetch" chain for changing data.

## What is it?

A **mutation** is any change of data: create, update or delete. A **Server Action** is an async function that runs on the server and can be called from a form or a component.

## How it works

| Before | With Server Actions |
|---|---|
| Form with `onSubmit` and state | `<form action={createProduct}>` |
| `fetch("/api/products", …)` | No fetch code |
| An API route | An async function |
| Manual refresh of the list | `revalidatePath()` |

Behind the scenes Next.js creates a POST endpoint for the function and calls it for you.

**Watch out:** because it is an endpoint, anyone can send a request to it. Every action needs its own permission check and validation.

## Interview questions

**Q1. What are Server Actions?**

Async functions marked with `"use server"` that run on the server and can be called from the client for mutations.

**Q2. Do they replace API routes?**

For your own UI's mutations, yes. Webhooks, public APIs and mobile clients still need Route Handlers.

**Q3. Should you use them to fetch data?**

No. They are POST requests, run one after another and are not cached. Read data in Server Components.

## Practice use case

**Any form in a business app:** new customer, edit profile, delete invoice.

**Try it:** count the files needed for one "create" feature in each approach.

---

[← Fetching from a Database](../10-data-fetching/72-fetching-from-a-database.md) · [Section](README.md) · [Forms with Server Actions →](../11-server-actions-and-forms/74-forms-with-server-actions.md)
