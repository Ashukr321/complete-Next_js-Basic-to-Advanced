const CACHE = "notes-v1";

self.addEventListener("install", (event) => {
    event.waitUntil(
        caches
            .open(CACHE)
            .then((cache) => cache.add("/"))
            .then(() => self.skipWaiting()),
    );
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches
            .keys()
            .then((keys) =>
                Promise.all(
                    keys
                        .filter((key) => key !== CACHE)
                        .map((key) => caches.delete(key)),
                ),
            )
            .then(() => self.clients.claim()),
    );
});

// The first page hands over the files it loaded before this worker took control.
self.addEventListener("message", (event) => {
    const urls = event.data.filter(
        (url) => new URL(url).origin === location.origin,
    );
    event.waitUntil(
        caches
            .open(CACHE)
            .then((cache) =>
                Promise.allSettled(
                    urls.map((url) => cache.add(url.split("#")[0])),
                ),
            ),
    );
});

async function save(request, response) {
    if (!response.ok) return;
    const cache = await caches.open(CACHE);
    await cache.put(request, response);
}

async function pageFromNetwork(event) {
    try {
        const response = await fetch(event.request);
        event.waitUntil(save(event.request, response.clone()));
        return response;
    } catch {
        return (
            (await caches.match(event.request)) ??
            (await caches.match("/")) ??
            Response.error()
        );
    }
}

// shortcut: /content files have no hash in their name, so an edited image stays stale
// for returning visitors until CACHE is renamed.
async function assetFromCache(event) {
    const cached = await caches.match(event.request);
    if (cached) return cached;
    const response = await fetch(event.request);
    event.waitUntil(save(event.request, response.clone()));
    return response;
}

self.addEventListener("fetch", (event) => {
    const { request } = event;
    const url = new URL(request.url);
    if (request.method !== "GET" || url.origin !== location.origin) return;
    if (request.mode === "navigate") event.respondWith(pageFromNetwork(event));
    else if (/^\/(_next\/static|icons|content)\//.test(url.pathname))
        event.respondWith(assetFromCache(event));
});
