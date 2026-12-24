import fs from "node:fs/promises";
import path from "node:path";
import { CONTENT_ROOT, getContent } from "@/lib/content";

export const dynamic = "force-static";
export const dynamicParams = false;

const TYPES: Record<string, string> = {
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".gif": "image/gif",
    ".html": "text/html; charset=utf-8",
};

export function generateStaticParams() {
    return getContent().assets.map((asset) => ({ path: asset.split("/") }));
}

export async function GET(
    _request: Request,
    { params }: { params: Promise<{ path: string[] }> },
) {
    const asset = (await params).path.map(decodeURIComponent).join("/");
    if (!getContent().assets.includes(asset))
        return new Response("Not found", { status: 404 });
    const file = await fs.readFile(
        /*turbopackIgnore: true*/ path.join(
            /*turbopackIgnore: true*/ CONTENT_ROOT,
            asset,
        ),
    );
    return new Response(new Uint8Array(file), {
        headers: {
            "Content-Type": TYPES[path.extname(asset).toLowerCase()],
            // Opened directly, an SVG or HTML file must not run with the site's origin.
            // A click on a link inside an embedded SVG may still open that page.
            "Content-Security-Policy":
                "sandbox allow-scripts allow-top-navigation-by-user-activation",
        },
    });
}
