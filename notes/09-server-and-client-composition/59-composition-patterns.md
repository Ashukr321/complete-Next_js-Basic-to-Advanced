# 59. Server and Client Composition Patterns

**Priority:** Skim · **Video:** [1:07](https://www.youtube.com/watch?v=HQcxPCDwTuE)

> **Remember:** Server: data, secrets, heavy libraries. Client: interaction.

## What is it?

A real page mixes both component types. **Composition patterns** are the ways to combine them so that secrets stay safe and bundles stay small.

## How it works

| Problem | Pattern | Lecture |
|---|---|---|
| Server code could leak to the browser | `server-only` | 60 |
| A library needs browser features | Client wrapper | 61 |
| Global state or theme | Provider with `children` | 62 |
| Browser code could run on the server | `client-only` | 63 |
| Bundle is too large | Move the boundary down | 64 |
| Server content inside client UI | Pass it as `children` | 65 |

## Interview questions

**Q1. How do you divide a page between server and client?**

Keep data access and layout on the server and extract the smallest interactive parts as client components.

**Q2. What are the most common mistakes?**

Putting `"use client"` at the top of a page, fetching in `useEffect` without need, and passing too much data as props.

## Practice use case

**Any dashboard page.** Data tables come from the server; sorting controls, date pickers and dialogs are client parts.

**Try it:** sketch one page as a tree and draw the line between server and client.

---

[← Streaming](../08-rendering/58-streaming.md) · [Section](README.md) · [Server-only Code →](../09-server-and-client-composition/60-server-only-code.md)
