# 104. Writing proxy.go

**Priority:** Skim · **Source:** [Next.js](https://nextjs.org/docs/app/api-reference/file-conventions/proxy-go)

> **Remember:** A `Proxy` function continues, rewrites, redirects or answers before routing.

## What is it?

The Go version of `proxy.ts`, which was called middleware before version 16. It runs before a request reaches a page or Route Handler.

## How it works

Put `proxy.go` next to the `app` folder, or in `src/`. It needs a `go.mod` file and the `goRoutes` flag from the previous notes.

```go
// proxy.go
package proxy

import (
	"net/http"
	"net/url"

	"nextjs.org/go/proxy"
)

var Config = proxy.Config{
	Matcher: []proxy.Matcher{
		{Source: "/dashboard/:path*"},
	},
}

func Proxy(w http.ResponseWriter, r *http.Request) {
	if _, err := r.Cookie("session"); err != nil {
		target := "/login?next=" + url.QueryEscape(r.URL.Path)
		http.Redirect(w, r, target, http.StatusTemporaryRedirect)
		return
	}
	proxy.Next(w)
}
```

| Goal | `proxy.ts` | `proxy.go` |
|---|---|---|
| Continue | `NextResponse.next()` | `proxy.Next(w)` |
| Show other content, same URL | `NextResponse.rewrite(url)` | `proxy.Rewrite(w, "/new-path")` |
| Redirect | `NextResponse.redirect(url)` | `http.Redirect(...)` |
| Answer directly | `NextResponse.json(...)` | Write to `w` and return |
| Choose the paths | `config.matcher` | `Config.Matcher` |

**Change a request header for the page**

```go
headers := r.Header.Clone()
headers.Set("Host", r.Host) // Go keeps the host outside the headers
headers.Set("x-country", "IN")
proxy.Next(w, proxy.WithRequestHeaders(headers))
```

**Watch out:**
- Without `Config.Matcher` it runs on **every** request.
- A project has one proxy file. `proxy.go` and `proxy.ts` cannot be combined.
- Values in `Config` must be written directly, not calculated.
- It works only with the App Router. The build fails if the project also has Pages Router routes.
- As with `proxy.ts`, a cookie check is a quick filter, not proof of a valid session. Check again where data is read.

## Interview questions

**Q1. How do you let a request continue in `proxy.go`?**

Call `proxy.Next(w)`. If you call neither `Next` nor `Rewrite`, whatever you wrote to `w` is the final response.

**Q2. Can you use `proxy.go` for some paths and `proxy.ts` for others?**

No, only one proxy file is allowed.

**Q3. Can a page read a cookie that the Go proxy sets?**

Yes. When the request continues or is rewritten, cookies set with `http.SetCookie` are visible through `cookies()`.

**Q4. Must the routes also be in Go?**

No. A Go proxy works in front of TypeScript pages and routes.

## Practice use case

**Old URLs after a redesign.** `/old-shop` is rewritten to `/shop`, and guests who open `/dashboard` are sent to the login page.

**Try it:** translate the middleware from lecture 46 into `proxy.go` and test it with and without the cookie.

---

[← Writing route.go](103-writing-route-go.md) · [Section](README.md) · [Building, Deploying and Limits of Go Routes →](105-build-deploy-and-limits.md)
