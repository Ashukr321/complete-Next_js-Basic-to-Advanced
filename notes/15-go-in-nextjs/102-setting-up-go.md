# 102. Setting Up Go

**Priority:** Next · **Source:** [Next.js](https://nextjs.org/docs/app/api-reference/file-conventions/route-go#setup)

> **Remember:** Install Go 1.24+, set `experimental.goRoutes`, add a `route.go` file.

## What is it?

The steps to run your first Go endpoint inside a Next.js app.

## How it works

**What you need**
- Next.js 16.5 or newer with the App Router
- Go 1.24 or newer on your `PATH`; check with `go version`
- Turbopack, which is the default. Webpack is not supported.

**Step 1: turn on the flag**

```ts
// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: { goRoutes: true },
};

export default nextConfig;
```

**Step 2: create a Go module in the project root**

```bash
go mod init example.com/app
```

A single simple route works without it. You need it for `proxy.go`, and for sharing Go code between routes. Commit `go.mod`; Next.js adds its own `nextjs.org/go` entry when needed.

**Step 3: write a route**

```go
// app/api/hello/route.go
package route

import (
	"encoding/json"
	"net/http"
)

func GET(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(map[string]string{"message": "Hello from Go!"})
}
```

**Step 4: run it**

```bash
npm run dev
curl http://localhost:3000/api/hello
```

The answer is `{"message":"Hello from Go!"}`. When you save the file, Next.js compiles that route again.

**Common problems**

| Problem | Reason |
|---|---|
| Go is not found | It is not on `PATH`. Open a new terminal, or set `TURBOPACK_GO` to the path of the Go program. |
| The build rejects the package | The file uses `package main`. Use another name, such as `package route`. |
| The method returns 405 | The function is missing, not in capitals, or is in another file than `route.go`. |
| A dependency is missing | `next build` does not download Go packages. Run `go mod download` first. |

## Interview questions

**Q1. How do you enable Go routes?**

Set `experimental.goRoutes` to `true` and have Go 1.24 or newer installed.

**Q2. Does the production server need Go?**

No. Go is needed for `next dev` and `next build`. `next start` runs the finished program.

**Q3. Why can the file not use `package main`?**

Next.js generates the main program itself and imports your folder as a package.

**Q4. Do other developers need Go if you add one Go route?**

Yes, everyone who runs or builds the project does, and so does the CI server. That is a real cost to consider.

## Practice use case

**Trying it safely.** Create a branch, add one `route.go` with a new URL and leave every existing endpoint unchanged. If the experiment fails, delete one file and the flag.

**Try it:** set up the hello route, then remove the flag and see what changes.

---

[← Go Support in Next.js](101-go-support.md) · [Section](README.md) · [Writing route.go →](103-writing-route-go.md)
