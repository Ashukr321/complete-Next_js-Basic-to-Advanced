import fs from "node:fs";
import path from "node:path";

export type Doc = {
    slug: string;
    title: string;
    description: string;
    category: { slug: string; title: string };
    /** Sub-folder heading in the sidebar; undefined for files directly in the category. */
    group?: string;
    body: string;
    /** Path of the .md file relative to the content root; undefined for image-only folders. */
    file?: string;
    /** Images placed on the page automatically because the markdown does not link them here. */
    images: string[];
    /** HTML visualizations that sit next to this doc. */
    visuals: string[];
};
export type Category = { slug: string; title: string; docs: Doc[] };
export type Content = {
    categories: Category[];
    docs: Doc[];
    /** Files served under /content. */
    assets: string[];
};

export const CONTENT_ROOT = process.env.CONTENT_DIR
    ? path.resolve(/*turbopackIgnore: true*/ process.env.CONTENT_DIR)
    : path.join(/*turbopackIgnore: true*/ process.cwd(), "..", "notes");

/** Unrelated images that should not appear on any page (paths relative to the content root). */
export const IGNORED_IMAGES: string[] = [];

const SKIPPED_DIRS = new Set(["website", "node_modules"]);
const IMAGE = /\.(svg|png|jpe?g|webp|gif)$/i;
const HTML = /\.html$/i;
const ACRONYMS =
    "API APIS CORS CRUD CSR CSRF CSS DOM HTML HTTP HTTPS JSON JWT PWA RBAC REST RSC SEO SQL SSG SSR UI URL XSS".split(
        " ",
    );
const SMALL_WORDS = new Set(["and", "in", "of", "the", "to", "vs", "with"]);
const EMPTY = "This topic is still being written.";

const isReadme = (name: string) => /^readme\.md$/i.test(name);
const stripNumber = (name: string) => name.replace(/^\d+[-_. ]+/, "");
const slugify = (name: string) =>
    stripNumber(name)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || "page";
const words = (file: string) =>
    path.posix
        .basename(file)
        .replace(/\.[^.]+$/, "")
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter(Boolean);

function humanize(name: string) {
    return stripNumber(name)
        .split(/[-_ ]+/)
        .filter(Boolean)
        .map((word, i) => {
            const upper = word.toUpperCase();
            if (upper === "NEXTJS") return "Next.js";
            if (ACRONYMS.includes(upper))
                return upper.replace(/^APIS$/, "APIs");
            if (i > 0 && SMALL_WORDS.has(word.toLowerCase()))
                return word.toLowerCase();
            return word[0].toUpperCase() + word.slice(1);
        })
        .join(" ");
}

/** Blanks out fenced code but keeps line numbers, so "# comment" in bash is not a heading. */
function withoutCode(markdown: string) {
    let fence = "";
    return markdown
        .split("\n")
        .map((line) => {
            const mark = line.match(/^\s*(`{3,}|~{3,})/)?.[1];
            if (fence) {
                if (mark?.startsWith(fence)) fence = "";
                return "";
            }
            if (mark) {
                fence = mark;
                return "";
            }
            return line;
        })
        .join("\n");
}

const plainText = (markdown: string) =>
    markdown
        .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
        .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
        .replace(/(\*\*|__|`)/g, "")
        .replace(/\s+/g, " ")
        .trim();

function describe(body: string) {
    for (const block of withoutCode(body).split(/\n\s*\n/)) {
        // The "Remember" quote opens every note and is its best one-line summary.
        const text = block
            .trim()
            .replace(/^> ?/gm, "")
            .replace(/^\*\*Remember:\*\*\s*/, "");
        // Skip headings, images, HTML, tables, lists, rules and the priority line.
        if (
            !text ||
            /^(#|!\[|<|\||[-*+] |\d+\. |-{3,}|\*\*Priority:)/.test(text)
        )
            continue;
        const plain = plainText(text);
        if (plain.length <= 160) return plain;
        return `${plain.slice(0, 159).replace(/\s+\S*$/, "")}…`;
    }
    return "";
}

function parse(raw: string, fallbackTitle: string, useFallback: boolean) {
    // The notes end with their own previous/next line; the site renders cards instead.
    const markdown = raw
        .replace(/^\uFEFF/, "")
        .replace(/\r\n/g, "\n")
        .replace(/\n(?:---\n+)?\[(?:← |Section\])[^\n]*\s*$/, "\n");
    const lines = markdown.split("\n");
    const at = withoutCode(markdown)
        .split("\n")
        .findIndex((line) => /^# \S/.test(line));
    const heading =
        at < 0 ? "" : plainText(lines[at].slice(2)).replace(/^\d+\.\s+/, "");
    const hasTitle = heading !== "" && heading.length <= 60;
    if (hasTitle) lines.splice(at, 1);
    return {
        title: hasTitle && !useFallback ? heading : fallbackTitle,
        body: lines.join("\n").trim(),
    };
}

/** Resolves a relative link from a markdown file to a path inside the content root. */
function resolvePath(fromFile: string, href: string) {
    const clean = href.replace(/[?#].*$/, "");
    let decoded = clean;
    try {
        decoded = decodeURIComponent(clean);
    } catch {
        // A stray "%" in a file name: use the link as written.
    }
    return decoded.startsWith("/")
        ? path.posix.normalize(decoded.slice(1))
        : path.posix.join(path.posix.dirname(fromFile), decoded);
}

const isExternal = (href: string) => /^([a-z][a-z0-9+.-]*:|\/\/)/i.test(href);

function linkedImages(doc: Doc) {
    if (!doc.file) return [];
    const text = withoutCode(doc.body);
    const found = [
        ...text.matchAll(
            /!\[[^\]]*\]\(\s*(?:<([^>]+)>|((?:[^()\s]|\([^()]*\))+))/g,
        ),
        ...text.matchAll(
            /<(?:img|source)\b[^>]*?\bsrc(?:set)?=(?:"([^"]+)"|'([^']+)')/gi,
        ),
    ].map((match) => match[1] ?? match[2]);
    return found
        .filter((src) => !isExternal(src))
        .map((src) => resolvePath(doc.file!, src));
}

export function loadContent(root: string): Content {
    const abs = (rel: string) => path.join(/*turbopackIgnore: true*/ root, rel);
    const list = (rel: string) => {
        const entries = fs
            .readdirSync(/*turbopackIgnore: true*/ abs(rel), {
                withFileTypes: true,
            })
            .filter((e) => !e.name.startsWith(".") && !SKIPPED_DIRS.has(e.name))
            .sort((a, b) =>
                a.name.localeCompare(b.name, "en", { numeric: true }),
            );
        return {
            files: entries.filter((e) => e.isFile()).map((e) => e.name),
            dirs: entries.filter((e) => e.isDirectory()).map((e) => e.name),
        };
    };
    const assets: string[] = [];
    const collectAssets = (dir: string) => {
        const { files, dirs } = list(dir);
        for (const name of files)
            if (IMAGE.test(name) || HTML.test(name))
                assets.push(path.posix.join(dir, name));
        for (const name of dirs) collectAssets(path.posix.join(dir, name));
    };
    collectAssets("");

    const usedSlugs = new Set<string>();
    const uniqueSlug = (slug: string) => {
        let result = slug;
        for (let n = 2; usedSlugs.has(result); n++) result = `${slug}-${n}`;
        usedSlugs.add(result);
        return result;
    };
    const readDoc = (
        file: string,
        slug: string,
        category: Doc["category"],
        folderTitle: string,
        group?: string,
    ): Doc => {
        const name = path.posix.basename(file);
        const useFolder = isReadme(name) || /^concept\.md$/i.test(name);
        const { title, body } = parse(
            fs.readFileSync(/*turbopackIgnore: true*/ abs(file), "utf8"),
            useFolder ? folderTitle : humanize(name.replace(/\.md$/i, "")),
            useFolder,
        );
        return {
            slug: uniqueSlug(slug),
            title,
            description: describe(body),
            category,
            group,
            body: body || EMPTY,
            file,
            images: [],
            visuals: [],
        };
    };

    const top = list("");
    const categories: Category[] = top.dirs
        .filter((name) => /^\d+[-_ ]/.test(name))
        .map((folder) => {
            const category = { slug: slugify(folder), title: humanize(folder) };
            const docs: Doc[] = [];
            const walk = (dir: string, slug: string, group?: string) => {
                const { files, dirs } = list(dir);
                const folderTitle = humanize(path.posix.basename(dir));
                const notes = files
                    .filter((name) => /\.md$/i.test(name))
                    .sort((a, b) => Number(isReadme(b)) - Number(isReadme(a)));
                for (const name of notes) {
                    const fileSlug = isReadme(name)
                        ? slug
                        : `${slug}/${slugify(name.replace(/\.md$/i, ""))}`;
                    docs.push(
                        readDoc(
                            path.posix.join(dir, name),
                            fileSlug,
                            category,
                            folderTitle,
                            group,
                        ),
                    );
                }
                if (!notes.length && files.some((name) => IMAGE.test(name))) {
                    docs.push({
                        slug: uniqueSlug(slug),
                        title: folderTitle,
                        description: `Diagrams for ${folderTitle}.`,
                        category,
                        group,
                        body: "",
                        images: files
                            .filter((name) => IMAGE.test(name))
                            .map((name) => path.posix.join(dir, name)),
                        visuals: [],
                    });
                }
                for (const name of dirs)
                    walk(
                        path.posix.join(dir, name),
                        `${slug}/${slugify(name)}`,
                        humanize(name),
                    );
            };
            walk(folder, category.slug);
            return { ...category, docs };
        })
        .filter((category) => category.docs.length > 0);

    const rootReadme = top.files.find(isReadme);
    if (rootReadme && categories.length > 0) {
        const { slug, title, docs } = categories[0];
        docs.unshift(
            readDoc(
                rootReadme,
                `${slug}/overview`,
                { slug, title },
                "Overview",
            ),
        );
    }

    const docs = categories.flatMap((category) => category.docs);
    const nearestDoc = (asset: string) => {
        let dir = path.posix.dirname(asset);
        while (true) {
            const here = docs.filter(
                (doc) => doc.file && path.posix.dirname(doc.file) === dir,
            );
            if (here.length) return here[0]; // README sorts first
            if (dir === ".") return docs[0];
            dir = path.posix.dirname(dir);
        }
    };

    const links = new Map(docs.map((doc) => [doc, new Set(linkedImages(doc))]));
    const linkedAnywhere = new Set(
        [...links.values()].flatMap((set) => [...set]),
    );
    for (const asset of assets) {
        if (HTML.test(asset)) {
            nearestDoc(asset)?.visuals.push(asset);
            continue;
        }
        if (IGNORED_IMAGES.includes(asset)) continue;
        const imageWords = words(asset);
        const matches = docs.filter(
            (doc) =>
                doc.file &&
                !isReadme(path.posix.basename(doc.file)) &&
                imageWords.length > 0 &&
                imageWords.every((word) => words(doc.file!).includes(word)),
        );
        for (const doc of matches)
            if (!links.get(doc)!.has(asset)) doc.images.push(asset);
        const placed =
            matches.length > 0 ||
            linkedAnywhere.has(asset) ||
            docs.some((doc) => doc.images.includes(asset));
        if (!placed) nearestDoc(asset)?.images.push(asset);
    }
    return { categories, docs, assets };
}

let cached: Content | undefined;
export function getContent() {
    // Re-read in development so edits to the notes show up on refresh.
    if (process.env.NODE_ENV !== "production") return loadContent(CONTENT_ROOT);
    return (cached ??= loadContent(CONTENT_ROOT));
}

export const getDoc = (slug: string) =>
    getContent().docs.find((doc) => doc.slug === slug);

export const docUrl = (doc: Pick<Doc, "slug">) => `/docs/${doc.slug}`;

export const assetUrl = (asset: string) =>
    `/content/${asset.split("/").map(encodeURIComponent).join("/")}`;

/** Site URL for a link or image in a note, or undefined when its target does not exist. */
export function resolveHref(doc: Doc, href: string, content = getContent()) {
    if (isExternal(href) || href.startsWith("#")) return href;
    const target = resolvePath(doc.file ?? "", href).replace(/\/$/, "");
    const hash = href.match(/#.*$/)?.[0] ?? "";
    const linked = content.docs.find(
        ({ file }) =>
            file !== undefined &&
            (file === target ||
                (isReadme(path.posix.basename(file)) &&
                    path.posix.dirname(file) === target)),
    );
    if (linked) return docUrl(linked) + hash;
    return content.assets.includes(target) ? assetUrl(target) : undefined;
}
