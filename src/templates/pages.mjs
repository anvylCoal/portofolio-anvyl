import { site } from "../content/site.mjs";
import { projects, categories, statuses } from "../content/projects.mjs";
import { research, researchStatuses } from "../content/research.mjs";
import { experience, education, activities, credentials } from "../content/experience.mjs";
import { expertise } from "../content/expertise.mjs";
import { page, esc, rel, ph, icons, cvLink } from "./layout.mjs";
import { thumbnail, heroField, hnfbDiagram } from "./visuals.mjs";

const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));
const pad = (n) => String(n).padStart(2, "0");
const statusPill = (key, map = statuses) => `<span class="status status--${key}">${esc(map[key] || key)}</span>`;
const seedOf = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);

// ── HOME ──────────────────────────────────────────────────────

function hero(base) {
  const cv = cvLink(base);
  const avail = site.availability
    ? `<p class="availability"><span class="pulse" aria-hidden="true"></span>${esc(site.availability.label)}</p>`
    : "";
  return `
<section class="hero" aria-labelledby="hero-title">
  <div class="container hero-grid">
    <div class="hero-copy">
      <p class="eyebrow mono">${site.positioning.map((p) => `<span>${esc(p)}</span>`).join('<span class="sep" aria-hidden="true">•</span>')}</p>
      <h1 id="hero-title" class="display">${esc(site.headline.lead)} <em class="serif">${esc(site.headline.emphasis)}</em></h1>
      <p class="lede">${esc(site.intro)}</p>
      <div class="cta-row">
        <a class="btn btn-primary" href="#work">View selected work ${icons.arrow}</a>
        <a class="btn btn-ghost" href="${cv.href}" ${cv.attrs}>${cv.label} ${cv.icon}</a>
      </div>
      <ul class="social-row" aria-label="Profiles">
        <li><a href="${esc(site.linkedin)}" target="_blank" rel="noopener">${icons.linkedin}<span>LinkedIn</span></a></li>
        <li><a href="${esc(site.github)}" target="_blank" rel="noopener">${icons.github}<span>GitHub</span></a></li>
        <li><a href="mailto:${esc(site.email)}">${icons.mail}<span>Email</span></a></li>
      </ul>
    </div>
    <div class="hero-visual">
      <div class="hero-field-wrap" aria-hidden="true">${heroField()}</div>
      <aside class="hero-panel glass glass-strong" aria-label="Profile summary">
        <div class="panel-head mono"><span>Field profile</span><span>${esc(site.initials)}—01</span></div>
        <p class="panel-name">${esc(site.name)}</p>
        <p class="panel-role">${esc(site.role)} · B.Sc. Applied Meteorology, IPB University</p>
        <dl class="panel-meta">
          <div><dt class="mono">Base</dt><dd>${esc(site.location)}</dd></div>
          <div><dt class="mono">Coord.</dt><dd class="mono">${esc(site.coordinates)}</dd></div>
          <div><dt class="mono">Current focus</dt><dd>Urban flood adaptation in Jakarta</dd></div>
          <div><dt class="mono">Practice</dt><dd>Climate risk · Geospatial · Data · Applied AI</dd></div>
        </dl>
        ${avail}
        <p class="fig-note mono">Contour field is decorative — not measured data.</p>
      </aside>
    </div>
  </div>
  <div class="container">
    <ol class="domain-strip" aria-label="Areas of practice">
      ${expertise.map((d, i) => `<li><a href="#exp-${d.key}"><span class="mono">${pad(i + 1)}</span>${esc(d.title)}</a></li>`).join("")}
    </ol>
  </div>
</section>`;
}

function sectionHead(index, label, title, intro = "") {
  return `<header class="section-head reveal">
    <p class="section-index mono"><span>${index}</span>${esc(label)}</p>
    <h2>${title}</h2>
    ${intro ? `<p class="section-intro">${intro}</p>` : ""}
  </header>`;
}

function projectCard(p, i, base) {
  return `
<article class="card glass reveal" data-cats="${p.cats.join(" ")}">
  <div class="card-media">
    ${thumbnail(p.visual, seedOf(p.slug), `Illustrative graphic for ${p.title}`)}
    <span class="fig-tag mono">Fig. ${pad(i + 1)} · illustrative</span>
  </div>
  <div class="card-body">
    <div class="card-meta"><span class="mono">${esc(p.category)}</span>${statusPill(p.status)}</div>
    <h3 class="card-title"><a class="stretched" href="${rel(base, `projects/${p.slug}/`)}">${esc(p.title)}</a></h3>
    <p class="card-summary">${esc(p.summary)}</p>
    <ul class="tags" aria-label="Tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
    <span class="card-cta" aria-hidden="true">View case study ${icons.arrow}</span>
  </div>
</article>`;
}

function projectRow(p, base) {
  return `
<li class="work-row reveal" data-cats="${p.cats.join(" ")}">
  <a href="${rel(base, `projects/${p.slug}/`)}">
    <span class="row-thumb" aria-hidden="true">${thumbnail(p.visual, seedOf(p.slug), "")}</span>
    <span class="row-main"><span class="row-title">${esc(p.title)}</span><span class="row-sum">${esc(p.summary)}</span></span>
    <span class="row-cat mono">${esc(p.category)}</span>
    ${statusPill(p.status)}
    <span class="row-arrow" aria-hidden="true">${icons.arrowUpRight}</span>
  </a>
</li>`;
}

function work(base) {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  const used = new Set(projects.flatMap((p) => p.cats));
  const filters = [{ key: "all", label: "All" }, ...categories.filter((c) => used.has(c.key))];
  return `
<section id="work" class="section" aria-labelledby="work-title">
  <div class="container">
    ${sectionHead("01", "Selected work", `<span id="work-title">Where climate questions meet data and software.</span>`, "Research, geospatial analysis and applied engineering — each with a case study that separates what is done from what is still in progress.")}
    <div class="work-toolbar reveal">
      <div class="filters" role="group" aria-label="Filter projects by category">
        ${filters.map((c, i) => `<button type="button" class="chip" data-filter="${c.key}" aria-pressed="${i === 0}">${esc(c.label)}</button>`).join("")}
      </div>
      <p class="legend mono" aria-label="Status legend">${Object.keys(statuses).map((k) => statusPill(k)).join("")}</p>
    </div>
    <p class="sr-only" aria-live="polite" data-filter-status></p>
    <div class="work-grid">${featured.map((p, i) => projectCard(p, i, base)).join("")}</div>
    <h3 class="subhead reveal" data-rest-head>More work &amp; experiments</h3>
    <ul class="work-list">${rest.map((p) => projectRow(p, base)).join("")}</ul>
    <p class="empty-state" data-empty hidden>Nothing in this category yet.</p>
  </div>
</section>`;
}

function expertiseSection(base) {
  return `
<section id="expertise" class="section" aria-labelledby="exp-title">
  <div class="container">
    ${sectionHead("02", "Expertise", `<span id="exp-title">Five domains, one practice.</span>`, "No skill bars — each domain links to the work that backs it up.")}
    <div class="exp-grid">
      ${expertise
        .map(
          (d, i) => `
      <article class="exp-panel glass reveal" id="exp-${d.key}">
        <div class="exp-head"><span class="idx mono">${pad(i + 1)}</span><h3>${esc(d.title)}</h3></div>
        <p class="exp-blurb">${esc(d.blurb)}</p>
        <ul class="skill-list">${d.skills.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
        <p class="exp-tools"><span class="mono label">Methods &amp; tools</span>${d.tools.map(esc).join(" · ")}</p>
        <p class="exp-evidence"><span class="mono label">Evidence</span>${d.evidence
          .filter((s) => bySlug[s])
          .map((s) => `<a href="${rel(base, `projects/${s}/`)}">${esc(bySlug[s].title.split(" — ")[0])}</a>`)
          .join("")}</p>
      </article>`
        )
        .join("")}
    </div>
  </div>
</section>`;
}

function researchSection(base) {
  return `
<section id="research" class="section" aria-labelledby="research-title">
  <div class="container">
    ${sectionHead("03", "Research & publications", `<span id="research-title">Research, reports and contributions.</span>`, "Status is stated plainly: ongoing work is marked ongoing, and contributions to institutional documents are not presented as personal publications.")}
    <p class="legend mono reveal">${Object.keys(researchStatuses).map((k) => statusPill(k, researchStatuses)).join("")}</p>
    <ol class="pub-list surface reveal">
      ${research
        .map(
          (r) => `
      <li class="pub">
        <div class="pub-year mono">${r.year ? esc(r.year) : ph("Year")}</div>
        <div class="pub-main">
          <div class="pub-meta">${statusPill(r.status, researchStatuses)}<span class="mono">${esc(r.type)}</span></div>
          <h3>${esc(r.title)}</h3>
          ${r.venue ? `<p class="pub-venue">${esc(r.venue)}</p>` : ""}
          <p class="pub-abstract">${esc(r.abstract)}</p>
          <p class="pub-domain mono">${esc(r.domain)}</p>
        </div>
        <div class="pub-link">${r.link ? `<a class="text-link" href="${rel(base, r.link.href)}">${esc(r.link.label)} ${icons.arrowUpRight}</a>` : ""}</div>
      </li>`
        )
        .join("")}
    </ol>
  </div>
</section>`;
}

function timeline(items, key = "org") {
  return `<ol class="timeline">${items
    .map(
      (e) => `
    <li>
      <div class="tl-head"><h4>${esc(e.role)}</h4><span class="mono tl-period">${e.period ? esc(e.period) : e.period === null ? ph("Dates") : ""}</span></div>
      <p class="tl-org">${esc(e[key])}</p>
      <ul>${e.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
    </li>`
    )
    .join("")}</ol>`;
}

function about(base) {
  const cv = cvLink(base);
  const ed = education[0];
  return `
<section id="about" class="section" aria-labelledby="about-title">
  <div class="container">
    ${sectionHead("04", "About & experience", `<span id="about-title">Applied climatology, put to work.</span>`)}
    <div class="about-grid">
      <div class="about-story reveal">
        ${site.about.map((p) => `<p>${esc(p)}</p>`).join("")}
        <h3 class="mini-head mono">Research interests</h3>
        <ul class="interest-list">${site.interests.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        <div class="edu-card glass">
          <p class="mono mini-head">Education</p>
          <h3>${esc(ed.school)}</h3>
          <p>${esc(ed.degree)}</p>
          <p class="mono edu-detail">${esc(ed.detail)} · ${ed.period ? esc(ed.period) : ph("Years")}</p>
          <p class="edu-courses">${ed.courses.map(esc).join(" · ")}</p>
        </div>
        <a class="btn btn-ghost" href="${cv.href}" ${cv.attrs}>${cv.label} ${cv.icon}</a>
      </div>
      <div class="about-exp reveal">
        <h3 class="mini-head mono">Experience</h3>
        ${timeline(experience)}
        <h3 class="mini-head mono">Teaching &amp; leadership</h3>
        ${timeline(activities.map((a) => ({ ...a, period: undefined })))}
        <h3 class="mini-head mono">Credentials</h3>
        <ul class="cred-list">${credentials.map((c) => `<li><a class="text-link" href="${esc(c.href)}" target="_blank" rel="noopener">${esc(c.label)} ${icons.arrowUpRight}</a></li>`).join("")}</ul>
      </div>
    </div>
  </div>
</section>`;
}

function contact(base) {
  const cv = cvLink(base);
  return `
<section id="contact" class="section section-contact" aria-labelledby="contact-title">
  <div class="container">
    <div class="contact-panel glass glass-strong reveal">
      <div class="contact-copy">
        <p class="section-index mono"><span>05</span>Contact</p>
        <h2 id="contact-title">Have a climate problem that needs <em class="serif">evidence</em>?</h2>
        <p>Research collaborations, climate-risk and geospatial analysis, or tools that make environmental data usable — email is the fastest way to reach me.</p>
      </div>
      <div class="contact-actions">
        <div class="email-row">
          <a class="email-link" href="mailto:${esc(site.email)}">${icons.mail}<span>${esc(site.email)}</span></a>
          <button class="icon-btn copy-btn" type="button" data-copy="${esc(site.email)}" aria-label="Copy email address">${icons.copy}</button>
          <span class="copy-status mono" role="status" data-copy-status></span>
        </div>
        <ul class="contact-links">
          <li><a href="${esc(site.linkedin)}" target="_blank" rel="noopener">${icons.linkedin}<span>LinkedIn</span>${icons.arrowUpRight}</a></li>
          <li><a href="${esc(site.github)}" target="_blank" rel="noopener">${icons.github}<span>GitHub</span>${icons.arrowUpRight}</a></li>
          <li><a href="${cv.href}" ${cv.attrs}>${icons.download}<span>Curriculum vitae</span>${icons.arrowUpRight}</a></li>
        </ul>
      </div>
    </div>
  </div>
</section>`;
}

export function homePage() {
  const base = "";
  const body = hero(base) + work(base) + expertiseSection(base) + researchSection(base) + about(base) + contact(base);
  return page({
    base,
    path: "",
    isHome: true,
    bodyClass: "home",
    description: `${site.name} — ${site.positioning.join(" · ")}. ${site.intro}`,
    body,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "Person",
      name: site.name,
      jobTitle: site.role,
      url: site.url,
      email: `mailto:${site.email}`,
      sameAs: [site.linkedin, site.github],
      alumniOf: { "@type": "CollegeOrUniversity", name: "IPB University" },
      knowsAbout: ["Applied climatology", "Climate risk", "Geospatial analytics", "Data science", "Applied AI"],
    },
  });
}

// ── CASE STUDY ────────────────────────────────────────────────

const CASE_SECTIONS = [
  ["overview", "Project overview"],
  ["problem", "Problem statement"],
  ["objectives", "Objectives"],
  ["data", "Data & sources"],
  ["methodology", "Methodology / architecture"],
  ["implementation", "Implementation"],
  ["findings", "Key findings / results"],
  ["limitations", "Limitations"],
  ["technologies", "Technologies used"],
  ["links", "Repository, demo & publications"],
];

function caseBlock(key, p, base) {
  const c = p.caseStudy;
  const v = c[key];
  const empty = v == null || (Array.isArray(v) && v.length === 0);
  const todo = (what) => `<p class="todo">${ph(`To be documented — ${what}`)}</p>`;
  switch (key) {
    case "overview":
    case "problem":
    case "implementation":
      return empty ? todo(key === "implementation" ? "build notes, screenshots, key decisions" : "add a short description") : `<p>${esc(v)}</p>`;
    case "findings":
      return empty
        ? `<p class="todo">${ph(p.status === "completed" ? "To be documented — add findings" : "Results not yet published — added once final")}</p><p class="muted small">Findings are only listed once they are final. Nothing on this page is a placeholder result.</p>`
        : `<p>${esc(v)}</p>`;
    case "objectives":
    case "limitations":
      return empty ? todo(`add ${key}`) : `<ul class="prose-list">${v.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
    case "data":
      return empty
        ? todo("list datasets, sources, period and resolution")
        : `<div class="table-wrap"><table class="data-table"><thead><tr><th scope="col">Dataset</th><th scope="col">Source</th><th scope="col">Period</th><th scope="col">Resolution</th></tr></thead><tbody>${v
            .map((d) => `<tr><td>${esc(d.name)}</td><td>${d.source ? esc(d.source) : ph("Source")}</td><td>${d.period ? esc(d.period) : ph("Period")}</td><td>${d.resolution ? esc(d.resolution) : ph("—")}</td></tr>`)
            .join("")}</tbody></table></div>`;
    case "methodology": {
      let out = empty ? todo("describe the method or architecture") : `<p>${esc(v)}</p>`;
      if (c.workflow?.length) {
        out += `<figure class="workflow-fig"><ol class="workflow">${c.workflow
          .map((w, i) => `<li><span class="mono wf-i">${pad(i + 1)}</span><strong>${esc(w.step)}</strong><span>${esc(w.detail)}</span></li>`)
          .join("")}</ol><figcaption class="mono">Conceptual workflow</figcaption></figure>`;
      }
      if (c.diagram === "hnfb") {
        out += `<figure class="diagram-fig surface-inset">${hnfbDiagram()}<figcaption><strong>Schematic, not results.</strong> How HNFB reads a spatial unit: its observed burden is compared with the burden expected from the hazard it faced. Units below the 1 : 1 line fared relatively better than expected — a signal consistent with adaptation, not proof of it. Points are illustrative.</figcaption></figure>`;
      }
      return out;
    }
    case "technologies":
      return empty ? todo("list tools, languages and platforms used") : `<ul class="tags tags-lg">${v.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;
    case "links":
      return empty
        ? todo("add repository, demo or publication links")
        : `<ul class="link-list">${v.map((l) => `<li><a class="text-link" href="${rel(base, l.href)}" target="_blank" rel="noopener">${esc(l.label)} ${icons.arrowUpRight}</a></li>`).join("")}</ul>`;
  }
  return "";
}

export function caseStudyPage(p, idx) {
  const base = "../../";
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];
  const body = `
<article class="case">
  <header class="case-hero">
    <div class="container case-hero-grid">
      <div>
        <a class="back-link mono" href="${base}#work">${icons.arrowLeft} All work</a>
        <p class="eyebrow mono">${esc(p.category)}</p>
        <h1 class="case-title">${esc(p.title)}</h1>
        <p class="lede">${esc(p.summary)}</p>
      </div>
      <dl class="case-meta glass">
        <div><dt class="mono">Status</dt><dd>${statusPill(p.status)}</dd></div>
        <div><dt class="mono">Year</dt><dd>${p.year ? esc(p.year) : ph("Year")}</dd></div>
        <div><dt class="mono">Role</dt><dd>${esc(p.role)}</dd></div>
        <div><dt class="mono">Focus</dt><dd><ul class="focus-list">${p.focus.map((f) => `<li>${esc(f)}</li>`).join("")}</ul></dd></div>
      </dl>
    </div>
  </header>
  <div class="container">
    <figure class="case-media glass">
      ${thumbnail(p.visual, seedOf(p.slug), `Illustrative graphic for ${p.title}`)}
      <figcaption class="fig-tag mono">Illustrative graphic · not project data</figcaption>
    </figure>
  </div>
  <div class="container case-layout">
    <nav class="toc" aria-label="On this page">
      <p class="mono toc-title">On this page</p>
      <ol>${CASE_SECTIONS.map(([k, l], i) => `<li><a href="#${k}" data-toc="${k}"><span class="mono">${pad(i + 1)}</span>${esc(l)}</a></li>`).join("")}</ol>
    </nav>
    <div class="case-body surface">
      ${CASE_SECTIONS.map(
        ([k, l], i) => `
      <section class="case-section" id="${k}" aria-labelledby="${k}-h">
        <h2 id="${k}-h"><span class="mono">${pad(i + 1)}</span>${esc(l)}</h2>
        ${caseBlock(k, p, base)}
      </section>`
      ).join("")}
    </div>
  </div>
  <nav class="container case-pager" aria-label="More projects">
    <a class="pager-link glass" href="${base}projects/${prev.slug}/"><span class="mono">Previous</span><span>${esc(prev.title)}</span></a>
    <a class="pager-link glass next" href="${base}projects/${next.slug}/"><span class="mono">Next</span><span>${esc(next.title)}</span></a>
  </nav>
</article>`;
  return page({
    base,
    path: `projects/${p.slug}/`,
    title: p.title,
    description: p.summary,
    body,
    bodyClass: "case-page",
    ogType: "article",
  });
}

// ── CV (printable) ────────────────────────────────────────────

export function cvPage() {
  const base = "../";
  const ed = education[0];
  const sec = (title, inner) => `<section class="cv-sec"><h2>${title}</h2>${inner}</section>`;
  const entries = (items) =>
    items
      .map(
        (e) => `<div class="cv-entry"><div class="cv-entry-head"><h3>${esc(e.role)} <span>— ${esc(e.org)}</span></h3><span class="mono">${e.period ? esc(e.period) : ""}</span></div><ul>${e.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`
      )
      .join("");
  const body = `
<div class="container cv-wrap">
  <div class="cv-toolbar">
    <a class="back-link mono" href="${base}">${icons.arrowLeft} Portfolio</a>
    <button class="btn btn-primary" type="button" data-print>${icons.print} Print / save as PDF</button>
  </div>
  <article class="cv-doc surface">
    <header class="cv-head">
      <div>
        <h1>${esc(site.name)}</h1>
        <p class="cv-role">${esc(site.role)} · ${site.positioning.map(esc).join(" · ")}</p>
      </div>
      <ul class="cv-contact mono">
        <li>${esc(site.location)}</li>
        <li><a href="mailto:${esc(site.email)}">${esc(site.email)}</a></li>
        <li><a href="${esc(site.linkedin)}">linkedin.com/in/rifkyhusaini</a></li>
        <li><a href="${esc(site.github)}">${esc(site.github.replace("https://", ""))}</a></li>
      </ul>
    </header>
    ${sec("Profile", `<p>${esc(site.intro)}</p>`)}
    ${sec("Experience", entries(experience))}
    ${sec(
      "Education",
      `<div class="cv-entry"><div class="cv-entry-head"><h3>${esc(ed.degree)} <span>— ${esc(ed.school)}</span></h3><span class="mono">${ed.period ? esc(ed.period) : ""}</span></div><p>${esc(ed.detail)}</p><p class="muted">Coursework: ${ed.courses.map(esc).join(", ")}.</p></div>`
    )}
    ${sec("Research &amp; contributions", `<ul class="cv-list">${research.map((r) => `<li><strong>${esc(r.title)}</strong> — ${esc(r.type)} (${esc(researchStatuses[r.status])}${r.year ? `, ${esc(r.year)}` : ""})</li>`).join("")}</ul>`)}
    ${sec("Projects", `<ul class="cv-list">${projects.map((p) => `<li><strong>${esc(p.title)}</strong> — ${esc(p.category)} (${esc(statuses[p.status])})</li>`).join("")}</ul>`)}
    ${sec("Teaching, leadership &amp; activities", entries(activities))}
    ${sec(
      "Skills",
      `<ul class="cv-list">${expertise.map((d) => `<li><strong>${esc(d.title)}:</strong> ${[...d.skills, ...d.tools].map(esc).join(", ")}</li>`).join("")}<li><strong>Languages:</strong> Indonesian; English — ${credentials.map((c) => `<a href="${esc(c.href)}">${esc(c.label.replace("English — ", ""))}</a>`).join("")}</li><li><strong>Soft skills:</strong> Critical thinking, communication, collaboration, leadership.</li></ul>`
    )}
  </article>
</div>`;
  return page({ base, path: "cv/", title: "Curriculum Vitae", description: `Curriculum vitae of ${site.name}. ${site.intro}`, body, bodyClass: "cv-page" });
}

export function notFoundPage() {
  // 404 is served from arbitrary paths on GitHub Pages, so use absolute root.
  const base = new URL(site.url).pathname;
  const body = `
<section class="container nf">
  <p class="mono eyebrow">404 · off the map</p>
  <h1 class="display">This page isn’t on <em class="serif">any</em> contour.</h1>
  <p class="lede">The link may be outdated. Head back to the portfolio.</p>
  <a class="btn btn-primary" href="${base}">Back to portfolio ${icons.arrow}</a>
</section>`;
  return page({ base, path: "404.html", title: "Page not found", description: "Page not found.", body, bodyClass: "nf-page" });
}
