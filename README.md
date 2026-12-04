# Rifky Husaini — Portfolio

Personal portfolio: **Climate & Sustainability · Data & Applied AI · Strategic Research**.

Plain static HTML, CSS and a little JavaScript. There are no runtime dependencies and no framework. A small zero-dependency Node script generates the pages from structured content files. The generated HTML is committed, so GitHub Pages serves it directly from the repository root.

## Structure

```
src/content/        ← EDIT THESE: all site content
  site.mjs          name, links, CV, headline, about text
  projects.mjs      projects + case-study content (cards, filters, pages)
  research.mjs      research & publications
  experience.mjs    experience, education, activities, credentials
  expertise.mjs     five expertise domains (+ evidence links to projects)
src/templates/      page templates and SVG illustration generators
assets/css/main.css design tokens (light/dark) and all styles
assets/js/main.js   theme, nav, filtering, reveal, copy, print
scripts/build.mjs   generator → index.html, projects/*/, cv/, 404.html, sitemap
scripts/og.mjs      optional: re-render assets/img/og.png (needs Playwright)
```

## Workflow

```bash
npm run build      # regenerate HTML after editing src/
npm run serve      # http://localhost:4173
```

Commit both `src/` and the generated files.

### Add a project

Append an object to `src/content/projects.mjs`. Copy an existing entry, then run `npm run build`. This gives you a new card, a filter entry, and a case-study page at `projects/<slug>/`. Any case-study field left `null` or `[]` renders as a clearly marked *“to be documented”* placeholder. Do not fill those fields with invented results.

### Add a CV PDF

Put the file at `assets/cv/Rifky-Husaini-CV.pdf`. Then set `cv.pdf` in `src/content/site.mjs` and rebuild. Every CV button then downloads the PDF. Until you do, the buttons open the printable web CV at `/cv/`.

### Placeholders

Values that still need confirming render as dashed mono labels such as `Year` or `Dates`. They are marked `PLACEHOLDER` or `confirm` in the content files.
