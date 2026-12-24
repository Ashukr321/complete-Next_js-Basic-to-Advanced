# 103. Writing route.go

**Priority:** Next · **Source:** [Next.js](https://nextjs.org/docs/app/api-reference/file-conventions/route-go)

> **Remember:** One function per HTTP method, with `w` for the response and `r` for the request.

## What is it?

The Go version of a Route Handler. It uses Go's standard `net/http` package, so normal Go knowledge applies.

## How it works

```go
func GET(w http.ResponseWriter, r *http.Request) { }
```

`w` writes the response and `r` holds the request. The function returns nothing.

**The same task in both languages**

| Task | `route.ts` | `route.go` |
|---|---|---|
| Dynamic param | `(await params).id` | `r.PathValue("id")` |
| Query string | `searchParams.get("q")` | `r.URL.Query().Get("q")` |
| Read JSON | `await request.json()` | `json.NewDecoder(r.Body).Decode(&data)` |
| Send JSON | `Response.json(data)` | `json.NewEncoder(w).Encode(data)` |
| Status code | `{ status: 201 }` | `w.WriteHeader(http.StatusCreated)` |
| Read a header | `request.headers.get("x")` | `r.Header.Get("x")` |
| Read a cookie | `cookieStore.get("theme")` | `r.Cookie("theme")` |
| Set a cookie | `cookieStore.set(...)` | `http.SetCookie(w, &http.Cookie{...})` |
| Redirect | `redirect("/login")` | `http.Redirect(w, r, "/login", 307)` |

**List and create**

```go
// app/api/products/route.go
package route

import (
	"encoding/json"
	"net/http"
	"strings"
	"sync"
)

type Product struct {
	ID   int    `json:"id"`
	Name string `json:"name"`
}

// For practice only: memory is lost on restart. Use a database in a real app.
var (
	mu       sync.Mutex
	products = []Product{{ID: 1, Name: "Keyboard"}}
)

func GET(w http.ResponseWriter, r *http.Request) {
	query := strings.ToLower(r.URL.Query().Get("q"))
	found := []Product{}

	mu.Lock()
	for _, p := range products {
		if strings.Contains(strings.ToLower(p.Name), query) {
			found = append(found, p)
		}
	}
	mu.Unlock()

	writeJSON(w, http.StatusOK, found)
}

func POST(w http.ResponseWriter, r *http.Request) {
	var input struct {
		Name string `json:"name"`
	}
	r.Body = http.MaxBytesReader(w, r.Body, 1<<20) // at most 1 MB
	if err := json.NewDecoder(r.Body).Decode(&input); err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]string{"error": "Invalid JSON"})
		return
	}
	name := strings.TrimSpace(input.Name)
	if name == "" {
		writeJSON(w, http.StatusBadRequest, map[string]string{"error": "Name is required"})
		return
	}

	mu.Lock()
	product := Product{ID: len(products) + 1, Name: name}
	products = append(products, product)
	mu.Unlock()

	writeJSON(w, http.StatusCreated, product)
}

func writeJSON(w http.ResponseWriter, status int, data any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	json.NewEncoder(w).Encode(data)
}
```

**One item, with a dynamic segment**

```go
// app/api/items/[id]/route.go
package route

import (
	"fmt"
	"net/http"
	"strconv"
)

func GET(w http.ResponseWriter, r *http.Request) {
	id, err := strconv.Atoi(r.PathValue("id"))
	if err != nil {
		http.Error(w, "The id must be a number", http.StatusBadRequest)
		return
	}
	fmt.Fprintf(w, "Item %d", id)
}
```

For a catch-all folder such as `[...slug]`, use `ParamValues(r, "slug")`. Next.js generates this helper, and it returns a list.

**Watch out:**
- Go needs a `return` after sending an error. Without it, the function continues.
- Set headers first, then the status, then the body. Headers set later have no effect.
- Many requests run at the same time, so shared variables need a lock such as `sync.Mutex`.
- Check permission inside the handler, exactly as in TypeScript.
- Add `const MaxDuration = 30` to limit the run time in seconds on platforms that support it.

## Interview questions

**Q1. What are the two parameters of a Go handler?**

`http.ResponseWriter` to write the response and `*http.Request` to read the request.

**Q2. What happens if only `GET` is defined and a `POST` arrives?**

The answer is `405 Method Not Allowed`. `HEAD` and `OPTIONS` are handled automatically.

**Q3. Why is `sync.Mutex` needed here but not in a Node.js example?**

Go handles requests in parallel, so two could change the list at the same moment. Node.js runs JavaScript on one thread.

**Q4. Why limit the body size?**

Without a limit, one very large request can use up the server's memory.

**Q5. Can `route.go` and `route.ts` be in the same folder?**

No. One URL can have only one handler.

## Practice use case

**Webhook receiver.** A payment provider sends thousands of events. The handler reads the raw body with `io.ReadAll`, checks the signature against those exact bytes and answers quickly. Decode the JSON only after the check.

**Try it:** add a `DELETE` function to the items route that returns status 204, then call it with `curl -X DELETE`.

---

[← Setting Up Go](102-setting-up-go.md) · [Section](README.md) · [Writing proxy.go →](104-writing-proxy-go.md)
