import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { filterTopics } from "@/components/search-palette";
import {
    assetUrl,
    CONTENT_ROOT,
    docUrl,
    IGNORED_IMAGES,
    loadContent,
    resolveHref,
    type Content,
} from "@/lib/content";

const isImage = (asset: string) => !asset.endsWith(".html");

/** Images missing from every page, whether linked in a body or placed automatically. */
function missingImages(content: Content) {
    const shown = new Set(
        content.docs.flatMap((doc) => [
            ...doc.images.map(assetUrl),
            ...[
                ...doc.body.matchAll(
                    /!\[[^\]]*\]\(<?([^)>]+)|<(?:img|source)[^>]+src(?:set)?="([^"]+)"/g,
                ),
            ]
                .map((match) => resolveHref(doc, match[1] ?? match[2], content))
                .filter((url) => url !== undefined),
        ]),
    );
    return content.assets.filter(
        (asset) =>
            isImage(asset) &&
            !IGNORED_IMAGES.includes(asset) &&
            !shown.has(assetUrl(asset)),
    );
}

describe("the real notes", () => {
    const content = loadContent(CONTENT_ROOT);
    const { docs, assets } = content;

    it("turns every markdown file into a page", () => {
        const files = fs
            .readdirSync(CONTENT_ROOT, { recursive: true, encoding: "utf8" })
            .filter((file) => file.endsWith(".md"));
        expect(files.length).toBeGreaterThan(0);
        expect(docs.filter((doc) => doc.file)).toHaveLength(files.length);
    });

    it("gives every doc a unique, URL-safe slug, a title and a description", () => {
        expect(new Set(docs.map((doc) => doc.slug)).size).toBe(docs.length);
        for (const doc of docs) {
            expect(doc.slug).toMatch(/^[a-z0-9-]+(\/[a-z0-9-]+)*$/);
            expect(doc.title.trim()).not.toBe("");
            expect(doc.title.toLowerCase()).not.toBe("concept");
            expect(doc.description).not.toBe("");
            expect(doc.description.length).toBeLessThanOrEqual(160);
        }
    });

    it("maps a README to its folder URL and knows nothing about missing files", () => {
        const readme = docs.find((doc) => doc.slug === "routing-fundamentals");
        expect(readme?.file).toBe("02-routing-fundamentals/README.md");
        expect(docs.find((doc) => doc.slug === "no/such/doc")).toBeUndefined();
    });

    it("has no broken links between notes", () => {
        const broken = docs.flatMap((doc) =>
            [...doc.body.matchAll(/\]\(([^)\s]+\.md)\)/g)]
                .filter((match) => !resolveHref(doc, match[1], content))
                .map((match) => `${doc.file}: ${match[1]}`),
        );
        expect(broken).toEqual([]);
    });

    it("shows every image on a page and serves nothing private", () => {
        expect(missingImages(content)).toEqual([]);
        expect(
            assets.filter((a) =>
                /(^|\/)(website|node_modules|\.git|\.claude)\//.test(a),
            ),
        ).toEqual([]);
    });
});

describe("content rules", () => {
    let root: string;
    let content: Content;
    const find = (slug: string) =>
        content.docs.find((doc) => doc.slug === slug)!;

    beforeAll(() => {
        root = fs.mkdtempSync(path.join(os.tmpdir(), "notes-"));
        const files: Record<string, string> = {
            "README.md": "# Site",
            "01_Intro/README.md": "# Anything\n\nIntro text.",
            "01_Intro/empty.md": "",
            "01_Intro/linked.md":
                "```bash\n# not a title\n```\n\n![a](./img/my%20pic.png)\n\n[ok](xss/concept.md#x) [bad](gone.md)",
            "01_Intro/img/my pic.png": "",
            "01_Intro/validation-vs-escaping.md": "# Validation",
            "01_Intro/validation.svg": "",
            "01_Intro/orphan.png": "",
            "01_Intro/demo.html": "",
            "01_Intro/xss/concept.md": "# Concept\n\nText.",
            "01_Intro/diagrams/flow.png": "",
            "website/secret.png": "",
            ".git/secret.png": "",
            ".claude/secret.png": "",
        };
        for (const [file, text] of Object.entries(files)) {
            fs.mkdirSync(path.dirname(path.join(root, file)), {
                recursive: true,
            });
            fs.writeFileSync(path.join(root, file), text);
        }
        content = loadContent(root);
    });
    afterAll(() => fs.rmSync(root, { recursive: true, force: true }));

    it("titles pages and starts with the overview", () => {
        expect(content.docs[0]).toMatchObject({
            slug: "intro/overview",
            title: "Overview",
        });
        expect(find("intro").title).toBe("Intro");
        expect(find("intro/linked").title).toBe("Linked");
        expect(find("intro/xss/concept")).toMatchObject({
            title: "XSS",
            group: "XSS",
        });
        expect(find("intro/empty").body).toBe(
            "This topic is still being written.",
        );
    });

    it("places every image, including unlinked ones", () => {
        expect(missingImages(content)).toEqual([]);
        expect(find("intro/validation-vs-escaping").images).toEqual([
            "01_Intro/validation.svg",
        ]);
        expect(find("intro").images).toEqual(["01_Intro/orphan.png"]);
        expect(find("intro").visuals).toEqual(["01_Intro/demo.html"]);
        expect(find("intro/linked").images).toEqual([]);
    });

    it("gives an image-only folder its own page", () => {
        expect(find("intro/diagrams").images).toEqual([
            "01_Intro/diagrams/flow.png",
        ]);
    });

    it("never exposes skipped folders", () => {
        expect(content.assets.some((a) => a.includes("secret"))).toBe(false);
    });

    it("rewrites links and drops the ones without a target", () => {
        const doc = find("intro/linked");
        expect(resolveHref(doc, "xss/concept.md#x", content)).toBe(
            `${docUrl(find("intro/xss/concept"))}#x`,
        );
        expect(resolveHref(doc, "gone.md", content)).toBeUndefined();
        expect(resolveHref(doc, "img/my%20pic.png", content)).toBe(
            "/content/01_Intro/img/my%20pic.png",
        );
    });
});

describe("search filter", () => {
    it("needs every word and does not match scattered letters", () => {
        expect(filterTopics("", "route dyn", ["Dynamic Routes"])).toBe(1);
        expect(filterTopics("", "cors", ["Web Security Overview"])).toBe(0);
    });
});
