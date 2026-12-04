import { site } from "../content/site.mjs";

export const esc = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Resolve a site-relative href against the page's base ("" or "../../"). */
export const rel = (base, href) => (/^(https?:|mailto:|tel:|#)/.test(href) ? href : base + href);

/** Clearly labelled editable placeholder. */
export const ph = (text) => `<span class="ph" title="Placeholder — edit in src/content">${esc(text)}</span>`;

const I = (d, extra = "") =>
  `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" ${extra}>${d}</svg>`;

export const icons = {
  arrow: I('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  arrowUpRight: I('<path d="M7 17 17 7M8 7h9v9"/>'),
  arrowUp: I('<path d="M12 19V5M6 11l6-6 6 6"/>'),
  arrowLeft: I('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
  download: I('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>'),
  mail: I('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
  copy: I('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/>'),
  sun: I('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  moon: I('<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/>'),
  menu: I('<path d="M4 8h16M4 16h16"/>'),
  close: I('<path d="M6 6l12 12M18 6 6 18"/>'),
  print: I('<path d="M7 9V3h10v6M7 17H4v-7h16v7h-3"/><rect x="7" y="14" width="10" height="7"/>'),
  linkedin: `<svg class="icon icon-fill" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4v-11Z"/></svg>`,
  github: `<svg class="icon icon-fill" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.58 9.58 0 0 1 5 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>`,
};

export function cvLink(base) {
  return site.cv.pdf
    ? { href: rel(base, site.cv.pdf), attrs: "download", label: "Download CV", icon: icons.download }
    : { href: rel(base, site.cv.page), attrs: "", label: "View CV", icon: icons.arrowUpRight };
}

const NAV = [
  { id: "work", label: "Work" },
  { id: "expertise", label: "Expertise" },
  { id: "research", label: "Research" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

function nav(base, isHome) {
  const href = (id) => (isHome ? `#${id}` : `${base}#${id}`);
  const links = NAV.map((n) => `<li><a class="nav-link" href="${href(n.id)}" data-nav="${n.id}">${n.label}</a></li>`).join("");
  return `
<header class="site-nav-wrap">
  <nav class="site-nav glass" aria-label="Primary">
    <a class="brand" href="${isHome ? "#top" : base || "./"}" aria-label="${esc(site.name)} — home">
      <span class="brand-mark" aria-hidden="true">${esc(site.initials)}</span>
      <span class="brand-name">${esc(site.name)}</span>
    </a>
    <ul class="nav-links" id="nav-links">${links}</ul>
    <div class="nav-actions">
      <button class="icon-btn theme-toggle" type="button" aria-label="Switch to dark theme" data-theme-toggle>
        <span class="t-sun">${icons.sun}</span><span class="t-moon">${icons.moon}</span>
      </button>
      <button class="icon-btn menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="nav-links" data-menu-toggle>
        <span class="m-open">${icons.menu}</span><span class="m-close">${icons.close}</span>
      </button>
    </div>
  </nav>
</header>`;
}

function footer(base) {
  const cv = cvLink(base);
  return `
<footer class="site-footer">
  <div class="container footer-inner">
    <p class="mono footer-id">${esc(site.name)} · ${esc(site.coordinates)}</p>
    <ul class="footer-links">
      <li><a href="mailto:${esc(site.email)}">Email</a></li>
      <li><a href="${esc(site.linkedin)}" rel="noopener" target="_blank">LinkedIn</a></li>
      <li><a href="${esc(site.github)}" rel="noopener" target="_blank">GitHub</a></li>
      <li><a href="${cv.href}" ${cv.attrs}>CV</a></li>
    </ul>
    <p class="mono footer-note">Hand-built with HTML, CSS &amp; a little JavaScript. Illustrations are schematic, not data.</p>
  </div>
</footer>
<a class="to-top glass" href="#top" aria-label="Back to top" data-to-top>${icons.arrowUp}</a>`;
}

const background = `
<div class="atmosphere" aria-hidden="true">
  <div class="glow glow-a"></div><div class="glow glow-b"></div><div class="glow glow-c"></div>
  <div class="grid-lines"></div>
</div>`;

/**
 * Full HTML document.
 * @param {object} o
 * @param {string} o.base   relative prefix to site root ("" or "../../")
 * @param {string} o.path   path of this page relative to site root (for canonical)
 */
export function page({ title, description, base = "", path = "", body, isHome = false, bodyClass = "", jsonLd = null, ogType = "website" }) {
  const url = site.url + path;
  const fullTitle = title ? `${title} — ${site.name}` : `${site.name} — ${site.positioning.join(" · ")}`;
  return `<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
<meta name="author" content="${esc(site.name)}">
<link rel="canonical" href="${esc(url)}">
<meta name="theme-color" content="#F2F6F1" data-theme-color>
<meta name="color-scheme" content="light dark">
<meta property="og:type" content="${ogType}">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(site.url)}assets/img/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(fullTitle)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${esc(site.url)}assets/img/og.png">
<link rel="icon" href="${base}assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&display=swap">
<link rel="stylesheet" href="${base}assets/css/main.css">
<script>
(function(){try{var t=localStorage.getItem("theme");if(t==="dark"||t==="light"){document.documentElement.dataset.theme=t;}}catch(e){}document.documentElement.classList.add("js");})();
</script>
${jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>` : ""}
</head>
<body class="${bodyClass}" id="top">
<a class="skip-link" href="#main">Skip to content</a>
${background}
${nav(base, isHome)}
<main id="main" tabindex="-1">
${body}
</main>
${footer(base)}
<script src="${base}assets/js/main.js" defer></script>
</body>
</html>
`;
}
