// ─────────────────────────────────────────────────────────────
// EXPERTISE — five domains. `evidence` lists project slugs that
// demonstrate the domain; they render as links to case studies.
// Keep `tools` to things you have actually used.
// ─────────────────────────────────────────────────────────────

export const expertise = [
  {
    key: "climate",
    title: "Climate & Environmental Science",
    blurb: "Trained in applied meteorology; reading climate as physical process and as risk.",
    skills: ["Applied climatology", "Climate risk assessment", "Urban climate", "Flood & environmental analysis"],
    tools: ["Station observations", "Climatological methods", "Hydrometeorology"],
    evidence: ["jakarta-urban-flood-adaptation", "north-sumatra-rainfall-clusters", "bnpb-flood-data-validation"],
  },
  {
    key: "geo",
    title: "Geospatial & Remote Sensing",
    blurb: "Turning satellite and spatial data into maps that answer a question.",
    skills: ["Google Earth Engine", "GIS", "Satellite data analysis", "Spatial statistics"],
    tools: ["ArcGIS", "Landsat-8", "TVDI / NDVI / LST"],
    evidence: ["indramayu-drought-tvdi", "karhutla-mapping", "jakarta-urban-flood-adaptation"],
  },
  {
    key: "data",
    title: "Data Science",
    blurb: "Statistical analysis and visualization that hold up to scrutiny.",
    skills: ["Python", "R", "Statistical analysis", "Data visualization"],
    tools: ["Cluster analysis", "Minitab", "Excel / Sheets"],
    evidence: ["north-sumatra-rainfall-clusters", "indonesia-climate-dashboard", "bnpb-flood-data-validation"],
  },
  {
    key: "ai",
    title: "Applied AI & Engineering",
    blurb: "Building the tools that make analysis repeatable.",
    skills: ["LLM applications", "AI automation", "API integration", "Software development"],
    tools: ["Full-stack apps", "Data extraction", "Workflow automation"],
    evidence: ["climate-risk-intelligence", "ai-research-audit-engine", "kucatat"],
  },
  {
    key: "strategy",
    title: "Sustainability & Strategic Research",
    blurb: "Connecting evidence to adaptation policy and decisions.",
    skills: ["Climate adaptation", "Environmental assessment", "Sustainability research", "Evidence-based decision support"],
    tools: ["NAP framework", "UNFCCC reporting (BTR)", "Loss & damage policy"],
    evidence: ["jakarta-urban-flood-adaptation", "campus-carbon-capstone"],
  },
];
