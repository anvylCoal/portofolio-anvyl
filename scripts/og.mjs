// Renders assets/img/og.png (1200×630) from the site's own CSS and visuals.
// Requires Playwright (not a project dependency): `npx playwright` or a global install.
// Run: node scripts/og.mjs  (with the site served at http://localhost:4173)
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { site } from "../src/content/site.mjs";
import { heroField } from "../src/templates/visuals.mjs";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const html = `<!DOCTYPE html><html data-theme="dark"><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500&family=Geist+Mono&family=Instrument+Serif:ital@1&display=swap">
<link rel="stylesheet" href="http://localhost:4173/assets/css/main.css">
<style>body{width:1200px;height:630px;overflow:hidden;margin:0}
.og{position:relative;height:100%;padding:72px 80px;display:flex;flex-direction:column;justify-content:space-between}
.og .field{position:absolute;right:-160px;top:-120px;width:760px;height:760px;opacity:.9;mask-image:radial-gradient(closest-side,#000 40%,transparent);-webkit-mask-image:radial-gradient(closest-side,#000 40%,transparent)}
.og h1{font-size:68px;line-height:1.02;letter-spacing:-.035em;max-width:880px;position:relative}
.og h1 em{color:var(--accent)}
.og .foot{display:flex;justify-content:space-between;align-items:center;position:relative}
.og .name{display:flex;align-items:center;gap:14px;font-size:24px;font-weight:500}
</style></head><body>
<div class="atmosphere"><div class="glow glow-a"></div><div class="glow glow-c"></div><div class="grid-lines"></div></div>
<div class="og"><div class="field">${heroField()}</div>
<p class="eyebrow mono" style="font-size:16px;position:relative">${site.positioning.join(' <span class="sep">•</span> ')}</p>
<h1>${site.headline.lead} <em class="serif">${site.headline.emphasis}</em></h1>
<div class="foot"><span class="name"><span class="brand-mark" style="width:44px;height:44px;font-size:14px">${site.initials}</span>${site.name}</span>
<span class="mono" style="font-size:15px;color:var(--text-2)">${site.coordinates}</span></div></div></body></html>`;
writeFileSync(new URL("../assets/img/og-source.html", import.meta.url), html);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.goto(new URL("../assets/img/og-source.html", import.meta.url).href, { waitUntil: "networkidle" });
await p.screenshot({ path: new URL("../assets/img/og.png", import.meta.url).pathname });
await b.close();
console.log("wrote assets/img/og.png");
