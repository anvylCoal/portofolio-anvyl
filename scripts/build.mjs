#!/usr/bin/env node
// Zero-dependency static site generator.
// Reads src/content/*.mjs, renders src/templates/*.mjs, writes HTML to the repo
// root so GitHub Pages can serve it directly. Run: `npm run build` (or `node scripts/build.mjs`).

import { mkdirSync, writeFileSync, rmSync, existsSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { projects } from "../src/content/projects.mjs";
import { site } from "../src/content/site.mjs";
import { homePage, caseStudyPage, cvPage, notFoundPage } from "../src/templates/pages.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = (rel, html) => {
  const file = join(root, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  console.log("  wrote", rel);
};

// Validate content before writing anything.
const slugs = new Set();
for (const p of projects) {
  if (!/^[a-z0-9-]+$/.test(p.slug)) throw new Error(`Invalid slug: ${p.slug}`);
  if (slugs.has(p.slug)) throw new Error(`Duplicate slug: ${p.slug}`);
  slugs.add(p.slug);
  for (const k of ["title", "category", "summary", "status", "cats", "caseStudy"])
    if (p[k] == null) throw new Error(`Project ${p.slug} is missing "${k}"`);
}

// Remove case-study folders for projects that no longer exist.
const projDir = join(root, "projects");
if (existsSync(projDir))
  for (const d of readdirSync(projDir)) if (!slugs.has(d)) rmSync(join(projDir, d), { recursive: true, force: true });

console.log("Building site…");
out("index.html", homePage());
projects.forEach((p, i) => out(`projects/${p.slug}/index.html`, caseStudyPage(p, i)));
out("cv/index.html", cvPage());
out("404.html", notFoundPage());

const urls = ["", "cv/", ...projects.map((p) => `projects/${p.slug}/`)];
out(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${site.url}${u}</loc></url>`)
    .join("\n")}\n</urlset>\n`
);
out("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${site.url}sitemap.xml\n`);
console.log(`Done — ${urls.length} pages.`);
