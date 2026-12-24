import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { CONTENT_ROOT, docUrl, loadContent } from "@/lib/content";

const { docs, categories } = loadContent(CONTENT_ROOT);
const read = (name: string) =>
    fs.readFileSync(path.join(CONTENT_ROOT, "diagrams", name), "utf8");

describe("diagrams", () => {
    it("have a source, both themes and the right width, and are all used", () => {
        const used = docs.flatMap(({ body }) =>
            [
                ...body.matchAll(
                    /diagrams\/([\w-]+)-dark\.svg">\s*<img src="[./]*diagrams\/([\w-]+)-light\.svg"[^>]* width="(\d+)"/g,
                ),
            ].map(([, dark, light, width]) => {
                expect(dark).toBe(light);
                for (const theme of ["light", "dark"])
                    expect(read(`${light}-${theme}.svg`)).toContain(
                        `viewBox="0 0 ${width} `,
                    );
                return light;
            }),
        );
        const sources = fs
            .readdirSync(path.join(CONTENT_ROOT, "..", "diagrams"))
            .filter((file) => file.endsWith(".txt"))
            .map((file) => file.replace(".txt", ""));
        expect(used.sort()).toEqual(sources.sort());
    });

    it("link every section from the mind map", () => {
        for (const theme of ["light", "dark"]) {
            const links = [
                ...read(`mind-map-${theme}.svg`).matchAll(/<a href="([^"]+)"/g),
            ].map((match) => match[1]);
            expect(links).toEqual(categories.map(docUrl));
            for (const link of links) expect(docs.map(docUrl)).toContain(link);
        }
    });
});
