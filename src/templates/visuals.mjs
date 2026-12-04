// Deterministic, lightweight SVG illustrations.
// IMPORTANT: these are decorative/schematic. They are always labelled as
// illustrative in the UI and must never be presented as measured data.
// Colors come from CSS classes (.v-*) so they follow the active theme.

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const f = (n) => Math.round(n * 10) / 10;
const fi = (n) => Math.round(n);

// Smooth closed path through points (Catmull–Rom → cubic Bézier).
function closedPath(pts) {
  const n = pts.length;
  let d = `M${fi(pts[0][0])} ${fi(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${fi(c1[0])} ${fi(c1[1])} ${fi(c2[0])} ${fi(c2[1])} ${fi(p2[0])} ${fi(p2[1])}`;
  }
  return d + "Z";
}

/** Concentric irregular contour rings around one or more peaks. */
export function contourPaths({ seed = 1, peaks, levels = 8, step = 14, squash = 1, points = 18 }) {
  const r = rng(seed);
  const out = [];
  for (const [cx, cy, base] of peaks) {
    const harm = [2, 3, 5].map((k) => ({ k, a: 0.06 + r() * 0.1, p: r() * Math.PI * 2 }));
    for (let l = 0; l < levels; l++) {
      const rad = base + l * step;
      const pts = [];
      for (let i = 0; i < points; i++) {
        const t = (i / points) * Math.PI * 2;
        let m = 1;
        for (const h of harm) m += h.a * Math.sin(h.k * t + h.p + l * 0.18);
        pts.push([cx + Math.cos(t) * rad * m, cy + Math.sin(t) * rad * m * squash]);
      }
      out.push({ d: closedPath(pts), level: l });
    }
  }
  return out;
}

const svgOpen = (w, h, label) =>
  `<svg class="viz" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label}" focusable="false">`;

function gridLines(w, h, s) {
  let d = "";
  for (let x = s; x < w; x += s) d += `M${x} 0V${h}`;
  for (let y = s; y < h; y += s) d += `M0 ${y}H${w}`;
  return `<path class="v-grid" d="${d}"/>`;
}

const W = 400, H = 250;

const makers = {
  flood(seed) {
    const rings = contourPaths({ seed, peaks: [[120, 90, 14], [300, 70, 10]], levels: 9, step: 15, squash: 0.75 });
    // a "coastline" band and low-lying water fill
    const r = rng(seed + 7);
    let coast = `M0 ${H - 60}`;
    for (let x = 0; x <= W; x += 25) coast += `L${x} ${f(H - 58 - Math.sin(x / 38) * 8 - r() * 6)}`;
    coast += `L${W} ${H}L0 ${H}Z`;
    return (
      gridLines(W, H, 25) +
      rings.map((c) => `<path class="v-line ${c.level % 4 === 0 ? "v-strong" : ""}" d="${c.d}"/>`).join("") +
      `<path class="v-water" d="${coast}"/>` +
      Array.from({ length: 4 }, (_, i) => `<path class="v-line v-wave" d="M0 ${H - 40 + i * 10}q50 -6 100 0t100 0t100 0t100 0"/>`).join("")
    );
  },
  risk(seed) {
    const r = rng(seed);
    let g = "";
    const s = 26;
    for (let y = 14; y < H - 10; y += s)
      for (let x = 14; x < W - 10; x += s) {
        const v = Math.max(0, Math.sin(x / 70) * Math.cos(y / 55) * 0.6 + r() * 0.45);
        g += `<rect class="v-cell" x="${x}" y="${y}" width="${s - 4}" height="${s - 4}" rx="3" opacity="${f(0.08 + v * 0.8)}"/>`;
      }
    return g + `<circle class="v-ring" cx="270" cy="110" r="46"/><circle class="v-ring" cx="270" cy="110" r="70"/>`;
  },
  ledger() {
    let g = "";
    const rows = [0.72, 0.38, 0.55, 0.9, 0.28, 0.62];
    g += `<rect class="v-panel" x="40" y="28" width="320" height="196" rx="14"/>`;
    g += `<rect class="v-bar v-accentfill" x="60" y="48" width="90" height="10" rx="5"/>`;
    g += `<rect class="v-bar" x="290" y="48" width="50" height="10" rx="5"/>`;
    rows.forEach((w, i) => {
      const y = 76 + i * 23;
      g += `<circle class="v-dot" cx="68" cy="${y + 6}" r="6"/>`;
      g += `<rect class="v-bar" x="84" y="${y + 1}" width="${f(150 * w)}" height="8" rx="4"/>`;
      g += `<rect class="v-bar ${i % 3 === 1 ? "v-accentfill" : ""}" x="${300 - f(40 * w)}" y="${y + 1}" width="${f(40 * w) + 40}" height="8" rx="4"/>`;
      if (i < rows.length - 1) g += `<path class="v-grid" d="M60 ${y + 17}H340"/>`;
    });
    return g;
  },
  dashboard(seed) {
    const r = rng(seed);
    let g = gridLines(W, H, 20);
    // an abstract archipelago of dots — schematic, not a map
    const islands = [[70, 110, 50, 22], [160, 150, 46, 16], [215, 95, 40, 26], [285, 120, 30, 18], [345, 140, 34, 20], [250, 175, 60, 7]];
    for (const [cx, cy, rx, ry] of islands)
      for (let i = 0; i < rx * 0.7; i++) {
        const t = r() * Math.PI * 2, d = Math.sqrt(r());
        const x = cx + Math.cos(t) * rx * d, y = cy + Math.sin(t) * ry * d;
        g += `<circle class="v-dot ${r() > 0.82 ? "v-hot" : ""}" cx="${f(x)}" cy="${f(y)}" r="${f(1.4 + r() * 2.4)}"/>`;
      }
    return g + `<rect class="v-panel" x="24" y="196" width="150" height="34" rx="8"/><path class="v-line v-strong" d="M34 220l18-8 18 4 18-10 18 6 18-9 18 3"/>`;
  },
  audit() {
    let g = `<rect class="v-panel" x="110" y="22" width="180" height="210" rx="10"/>`;
    const ws = [0.9, 0.8, 0.95, 0.6, 0.85, 0.9, 0.7, 0.88, 0.5];
    ws.forEach((w, i) => {
      const y = 46 + i * 19;
      g += `<rect class="v-bar ${i === 2 || i === 6 ? "v-accentfill" : ""}" x="128" y="${y}" width="${f(144 * w)}" height="7" rx="3.5"/>`;
    });
    g += `<path class="v-line v-strong" d="M298 64h40M298 140h40"/><circle class="v-dot v-hot" cx="344" cy="64" r="5"/><circle class="v-dot" cx="344" cy="140" r="5"/>`;
    g += `<path class="v-line" d="M60 80h36M60 120h36M60 160h36"/>`;
    return g;
  },
  fire(seed) {
    const rings = contourPaths({ seed, peaks: [[200, 125, 10]], levels: 8, step: 16, squash: 0.7 });
    const r = rng(seed + 3);
    let g = gridLines(W, H, 25) + rings.map((c) => `<path class="v-line" d="${c.d}"/>`).join("");
    for (let i = 0; i < 46; i++) {
      const t = r() * Math.PI * 2, d = Math.pow(r(), 0.6) * 95;
      g += `<circle class="v-dot v-hot" cx="${f(200 + Math.cos(t) * d * 1.4)}" cy="${f(125 + Math.sin(t) * d * 0.7)}" r="${f(1.5 + r() * 2.5)}" opacity="${f(0.35 + r() * 0.6)}"/>`;
    }
    return g;
  },
  drought(seed) {
    const r = rng(seed);
    let g = "";
    const s = 21;
    for (let y = 0; y < H; y += s)
      for (let x = 0; x < W; x += s) {
        const v = Math.min(1, Math.max(0, 0.5 + Math.sin(x / 60 + 1) * 0.25 + Math.cos(y / 45) * 0.2 + (r() - 0.5) * 0.25));
        g += `<rect class="${v > 0.62 ? "v-dry" : "v-cell"}" x="${x}" y="${y}" width="${s - 1}" height="${s - 1}" opacity="${f(0.12 + v * 0.6)}"/>`;
      }
    return g;
  },
  clusters(seed) {
    const r = rng(seed);
    let g = gridLines(W, H, 25) + `<path class="v-axis" d="M30 220H380M30 220V20"/>`;
    const cs = [[110, 150, ""], [230, 90, "v-accentfill"], [310, 170, "v-hot"]];
    for (const [cx, cy, cl] of cs) {
      g += `<circle class="v-ring" cx="${cx}" cy="${cy}" r="42"/>`;
      for (let i = 0; i < 16; i++) {
        const t = r() * Math.PI * 2, d = Math.sqrt(r()) * 34;
        g += `<circle class="v-dot ${cl}" cx="${f(cx + Math.cos(t) * d)}" cy="${f(cy + Math.sin(t) * d)}" r="3.4"/>`;
      }
    }
    return g;
  },
  validation(seed) {
    const r = rng(seed);
    let g = `<rect class="v-panel" x="40" y="26" width="320" height="200" rx="12"/>`;
    for (let i = 0; i < 8; i++) {
      const y = 46 + i * 22;
      g += `<rect class="v-bar" x="60" y="${y}" width="${f(70 + r() * 60)}" height="7" rx="3.5"/>`;
      g += `<rect class="v-bar" x="210" y="${y}" width="${f(30 + r() * 40)}" height="7" rx="3.5"/>`;
      const ok = r() > 0.25;
      g += ok
        ? `<path class="v-line v-strong" d="M318 ${y + 4}l5 5 9-10"/>`
        : `<path class="v-line v-hotline" d="M319 ${y - 1}l10 10M329 ${y - 1}l-10 10"/>`;
    }
    return g;
  },
  carbon() {
    let g = gridLines(W, H, 25) + `<path class="v-axis" d="M40 215H370"/>`;
    const hs = [120, 150, 135, 165, 140, 118, 104, 92];
    hs.forEach((h, i) => (g += `<rect class="v-bar ${i > 4 ? "v-accentfill" : ""}" x="${58 + i * 39}" y="${215 - h}" width="24" height="${h}" rx="4"/>`));
    return g + `<path class="v-line v-strong" d="M70 90 C150 60 220 70 260 100 S340 130 360 125"/>`;
  },
};

export function thumbnail(kind, seed = 3, label = "Illustrative graphic") {
  const make = makers[kind] || makers.flood;
  return `${svgOpen(W, H, label)}${make(seed)}</svg>`;
}

/** Hero contour field — large, decorative. */
export function heroField() {
  const w = 640, h = 640;
  const rings = contourPaths({ seed: 11, peaks: [[180, 190, 12], [470, 150, 8]], levels: 14, step: 20, squash: 0.86, points: 22 });
  let g = `<svg class="viz hero-field" viewBox="0 0 ${w} ${h}" aria-hidden="true" focusable="false">`;
  g += rings.map((c) => `<path class="v-line ${c.level % 5 === 0 ? "v-strong" : ""}" d="${c.d}"/>`).join("");
  // locator crosshair on the primary peak
  g += `<g class="locator-mark"><path class="v-axis" d="M180 150V176M180 204V230M140 190H166M194 190H220"/><circle class="v-ring-solid" cx="180" cy="190" r="8"/><circle class="v-accentfill" cx="180" cy="190" r="3.5"/><text class="v-text" x="198" y="170">06°33′S 106°43′E</text></g>`;
  g += `</svg>`;
  return g;
}

/** Schematic for the HNFB concept: observed vs expected burden. */
export function hnfbDiagram() {
  const r = rng(42);
  let pts = "";
  for (let i = 0; i < 26; i++) {
    const x = 70 + r() * 290;
    const y = 270 - (x - 60) * 0.78 + (r() - 0.5) * 120;
    const above = 270 - (x - 60) * 0.78 > y; // visually above line = higher burden than expected
    pts += `<circle class="v-dot ${above ? "v-hot" : "v-accentfill"}" cx="${f(x)}" cy="${f(Math.max(40, Math.min(262, y)))}" r="4.5"/>`;
  }
  return `<svg class="viz hnfb" viewBox="0 0 420 320" role="img" aria-labelledby="hnfb-t hnfb-d">
<title id="hnfb-t">Schematic: observed versus expected flood burden</title>
<desc id="hnfb-d">Conceptual diagram. Points above the one-to-one line had higher burden than their hazard would predict; points below had lower burden. Points are illustrative, not study results.</desc>
${gridLines(420, 320, 30)}
<path class="v-region-hot" d="M60 270 L380 20 L60 20 Z"/>
<path class="v-region-ok" d="M60 270 L380 20 L380 270 Z"/>
<path class="v-axis" d="M60 270H390M60 270V14"/>
<path class="v-line v-strong v-dash" d="M60 270 L380 20"/>
${pts}
<text class="v-text" x="390" y="295" text-anchor="end">expected burden (given hazard) →</text>
<text class="v-text" x="22" y="140" transform="rotate(-90 22 140)" text-anchor="middle">observed burden →</text>
<text class="v-text v-text-strong" x="78" y="44">higher than expected</text>
<text class="v-text v-text-strong" x="372" y="252" text-anchor="end">lower than expected</text>
<text class="v-text" x="300" y="72" transform="rotate(-38 300 72)">1 : 1</text>
</svg>`;
}
