// Turns the .txt sources in this folder into notes/diagrams/<name>-light.svg and -dark.svg.
//   git clone https://github.com/tt-a1i/archify <temp folder outside this repo>
//   node diagrams/build.mjs <temp folder>
// Built with Archify 3.4.0 (bca5338). Its exporter needs Chrome.
import assert from "node:assert";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const here = import.meta.dirname;
const out = path.join(here, "..", "notes", "diagrams");
const archify = path.resolve(process.argv[2] ?? "", "archify");
const cli = path.join(archify, "bin", "archify.mjs");
assert(fs.existsSync(cli), "Usage: node diagrams/build.mjs <archify clone>");

const labels = (text) => {
  const [label, sublabel] = text.split("|").map((part) => part.trim());
  return { label, ...(sublabel && { sublabel }) };
};
const meta = (title) => ({
  title,
  output: "diagram.html",
  animation: "none",
  legend: { mode: "hidden" },
});

/** "id type Label | sublabel" lines are steps; "a -> b: label" lines are arrows. The first arrow line is the main path. */
function flow(title, lines) {
  const states = [];
  const chains = [];
  for (const line of lines) {
    if (line.includes("->")) {
      const [chain, label] = line.split(":").map((part) => part.trim());
      chains.push({ ids: chain.split("->").map((id) => id.trim()), label });
    } else {
      const [, id, type, text] = line.match(/^(\S+)\s+(\S+)\s+(.+)$/);
      states.push({ id, type, ...labels(text) });
    }
  }
  return {
    schema_version: 3,
    diagram_type: "lifecycle",
    meta: meta(title),
    mainPath: chains[0].ids,
    states,
    transitions: chains.flatMap(({ ids, label }) =>
      ids.slice(1).map((to, i) => ({
        from: ids[i],
        to,
        ...(label && { label }),
      })),
    ),
  };
}

/** "folder Label | sublabel" lines become boxes on both sides of the title. */
function mindMap(title, lines) {
  const [width, height, gap] = [270, 56, 18];
  const half = Math.ceil(lines.length / 2);
  const columnHeight = half * (height + gap) - gap;
  const center = { x: 390, width: 180 };
  const sections = lines.map((line, i) => {
    const [, folder, text] = line.match(/^(\S+)\s+(.+)$/);
    const left = i < half;
    const row = left ? i : i - half;
    const offset = left
      ? 0
      : (columnHeight - (lines.length - half) * (height + gap) + gap) / 2;
    return {
      id: `s-${folder}`,
      type: left ? "frontend" : "database",
      icon: "none",
      ...labels(text),
      pos: [left ? 20 : 670, 20 + offset + row * (height + gap)],
      size: [width, height],
    };
  });
  return {
    schema_version: 1,
    diagram_type: "architecture",
    meta: { ...meta(title), viewBox: [960, columnHeight + 40] },
    components: [
      {
        id: "root",
        type: "backend",
        icon: "none",
        label: title,
        pos: [center.x, 20 + (columnHeight - 64) / 2],
        size: [center.width, 64],
      },
      ...sections,
    ],
    connections: sections.map(({ id, type, pos }) => {
      const left = type === "frontend";
      const trunk = left ? 340 : 620; // one shared line per side, so branches never cross
      const middle = 20 + columnHeight / 2;
      const y = pos[1] + height / 2;
      return {
        from: "root",
        to: id,
        fromSide: left ? "left" : "right",
        toSide: left ? "right" : "left",
        ...(y !== middle && {
          via: [
            [trunk, middle],
            [trunk, y],
          ],
        }),
      };
    }),
  };
}

/** Drops embedded fonts, editor metadata and every CSS rule that matches nothing in this SVG. */
function slim(svg) {
  svg = svg.replace(
    /<metadata[\s\S]*?<\/metadata>/g,
    "<metadata>Made with Archify, https://github.com/tt-a1i/archify (Apache-2.0). See LICENSE and NOTICE.</metadata>",
  );
  // Archify makes boxes focusable for its own viewer; here they are plain drawings.
  svg = svg.replace(
    / (?:tabindex|role(?=="button)|aria-pressed|aria-label)="[^"]*"/g,
    "",
  );
  const markup = svg.replace(/<style>[\s\S]*?<\/style>/g, "");
  const classes = new Set(
    [...markup.matchAll(/\bclass="([^"]*)"/g)].flatMap((m) =>
      m[1].split(/\s+/),
    ),
  );
  const matches = (selector) =>
    [...selector.matchAll(/:is\(([^)]*)\)/g)].every((m) =>
      m[1].split(",").some(matches),
    ) &&
    selector
      .replace(/:(is|not|has)\([^)]*\)/g, "")
      .match(/\.[\w-]+|\[[^\]]+\]/g)
      ?.every((token) =>
        token[0] === "."
          ? classes.has(token.slice(1))
          : markup.includes(` ${token.slice(1, -1)}`),
      ) !== false;
  return svg.replace(/<style>([\s\S]*?)<\/style>/g, (_, css) => {
    const rules =
      css
        .replace(/<!\[CDATA\[|\]\]>/g, "")
        .replace(/\/\*[\s\S]*?\*\//g, "")
        .replace(/@font-face\s*\{[^}]*\}/g, "")
        .match(/[^{}]+\{[^}]*\}/g) ?? [];
    const used = rules
      .map((rule) => rule.trim())
      .filter((rule) => {
        const [selectors, body] = rule.split("{");
        if (/^\s*(--[\w-]+:[^;]*;\s*)*\}$/.test(body))
          return css.includes("var(--") || markup.includes("var(--");
        return selectors.split(/,(?![^(]*\))/).some(matches);
      });
    return `<style>${[...new Set(used)].join("\n").replaceAll("&", "&amp;").replaceAll("<", "&lt;")}</style>`;
  });
}

/** Archify leaves wide gaps; tighter ones let a flow fit the page's text column at a readable size. */
function tighten(svg, { mainPath, states }) {
  const shift = 42;
  const moved = (x, i) => Number(x) - i * shift;
  if (mainPath.length === states.length)
    mainPath.forEach((id, i) => {
      svg = svg.replace(
        `<g id="node-${id}"`,
        `<g transform="translate(${-i * shift})" id="node-${id}"`,
      );
    });
  let right = 0;
  for (const [, dx, box] of svg.matchAll(
    /<g (?:transform="translate\((-?\d+)\)" )?id="node-([\s\S]*?)<\/text>/g,
  )) {
    const [, x, width] = box.match(
      /<rect x="([\d.]+)" y="[\d.]+" width="([\d.]+)"/,
    );
    right = Math.max(right, Number(x) + Number(width) + Number(dx ?? 0));
  }
  if (mainPath.length === states.length) {
    let edge = 0;
    svg = svg.replace(
      /d="M ([\d.]+) (\d+) L ([\d.]+) \2"(?= (?:fill="none" stroke="#|class="a-emphasis" data-animate))/g,
      (_, from, y, to) => {
        const i = Math.floor(edge++ / 2); // each arrow is drawn twice: halo, then line
        return `d="M ${moved(from, i)} ${y} L ${moved(to, i + 1)} ${y}"`;
      },
    );
    assert.equal(
      edge,
      2 * (mainPath.length - 1),
      "Archify's arrow markup changed",
    );
  }
  const width = Math.ceil(right + 28);
  return svg
    .replace(/viewBox="0 0 [\d.]+/, `viewBox="0 0 ${width}`)
    .replace(/ width="[\d.]+"/, ` width="${width}"`)
    .replace(
      /(class="archify-bake-background" x="0" y="0" width=")[\d.]+/,
      `$1${width}`,
    );
}

/** Archify only links to .html files, so section links are added here. */
function link(svg, folder) {
  const start = svg.indexOf(`<g id="node-s-${folder}"`);
  assert(start >= 0, `No box for ${folder}`);
  const end = svg.indexOf("</g>", start) + 4;
  const box = svg.slice(start, end);
  return `${svg.slice(0, start)}<a href="/docs/${folder.replace(/^\d+-/, "")}" target="_top">${box}</a>${svg.slice(end)}`;
}

fs.mkdirSync(out, { recursive: true });
const temp = fs.mkdtempSync(path.join(os.tmpdir(), "diagrams-"));
for (const file of fs
  .readdirSync(here)
  .filter((name) => name.endsWith(".txt"))) {
  const name = file.slice(0, -4);
  const [first, ...lines] = fs
    .readFileSync(path.join(here, file), "utf8")
    .split(/\r?\n/)
    .filter((line) => line.trim());
  const isMap = name === "mind-map";
  const diagram = (isMap ? mindMap : flow)(
    first.replace(/^title:\s*/, ""),
    lines,
  );
  const json = path.join(temp, `${name}.json`);
  fs.writeFileSync(json, JSON.stringify(diagram));
  execFileSync(
    process.execPath,
    [cli, "export-svg", diagram.diagram_type, json, path.join(temp, name)],
    { stdio: ["ignore", "ignore", "inherit"] },
  );
  for (const theme of ["light", "dark"]) {
    let svg = slim(
      fs.readFileSync(path.join(temp, `${name}-${theme}.svg`), "utf8"),
    );
    if (!isMap) svg = tighten(svg, diagram);
    else for (const line of lines) svg = link(svg, line.split(/\s/)[0]);
    fs.writeFileSync(path.join(out, `${name}-${theme}.svg`), svg);
  }
  console.log(name);
}
for (const file of ["LICENSE", "LICENSE-MIT", "NOTICE"])
  fs.copyFileSync(path.join(archify, file), path.join(out, file));
fs.rmSync(temp, { recursive: true, force: true });
