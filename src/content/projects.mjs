// ─────────────────────────────────────────────────────────────
// PROJECTS — one object per project. Adding a new project here
// automatically adds a card, a filter entry and a case-study page.
//
// status:   "completed" | "in-progress" | "prototype"
// cats:     filter keys, see `categories` below
// visual:   thumbnail generator key (see src/templates/visuals.mjs)
// featured: true → large card in "Selected Work"
//
// Any case-study field left as null/[] renders a clearly labelled
// "to be documented" placeholder — never invent results to fill it.
// Status values marked "confirm" below were set from context and
// should be verified.
// ─────────────────────────────────────────────────────────────

export const categories = [
  { key: "research", label: "Climate Research" },
  { key: "geospatial", label: "Geospatial" },
  { key: "ai", label: "Applied AI" },
  { key: "dataviz", label: "Data & Visualization" },
  { key: "engineering", label: "Software Engineering" },
];

export const statuses = {
  completed: "Completed",
  "in-progress": "In Progress",
  prototype: "Research Prototype",
};

export const projects = [
  // ── FEATURED ───────────────────────────────────────────────
  {
    slug: "jakarta-urban-flood-adaptation",
    featured: true,
    title: "Jakarta Urban Flood Adaptation Research",
    category: "Climate Research / Geospatial Analytics",
    cats: ["research", "geospatial"],
    status: "in-progress",
    year: null, // PLACEHOLDER: e.g. "2025 — present"
    role: "Researcher (thesis / ongoing research)",
    visual: "flood",
    summary:
      "A hazard-normalized look at flood burden across Jakarta: comparing observed burden with what local hazard conditions would lead us to expect, alongside environmental forcing and population exposure.",
    focus: [
      "Hazard-normalized flood burden (HNFB)",
      "Environmental forcing",
      "Population exposure",
      "Spatial diagnostics",
      "Urban adaptation assessment",
    ],
    tags: ["HNFB", "Spatial diagnostics", "Exposure analysis", "GIS"],
    caseStudy: {
      overview:
        "Jakarta floods almost every year, but raw flood impact mostly tells you where the water was. This research asks a narrower question: given the hazard an area actually faced, was its flood burden higher or lower than expected? The core tool is a hazard-normalized flood burden (HNFB) diagnostic, read together with environmental forcing and population exposure.",
      problem:
        "Comparing flood impacts between places or years is easily confounded by differences in hazard intensity. A district that reports less damage may simply have received less rain, not be better adapted. Without normalizing for hazard, adaptation assessments risk rewarding luck and penalizing exposure.",
      objectives: [
        "Construct a hazard-normalized flood burden (HNFB) diagnostic for Jakarta.",
        "Characterize the environmental forcing behind flood events.",
        "Relate flood burden to population exposure.",
        "Use spatial diagnostics to identify where burden departs from expectation.",
        "Discuss what these departures can — and cannot — say about urban adaptation.",
      ],
      data: [], // PLACEHOLDER: list datasets, e.g. { name, source, period, resolution }
      methodology:
        "HNFB is an observed-versus-expected burden diagnostic. For each spatial unit and event, an expected flood burden is estimated from hazard conditions; the observed burden is then compared against that expectation. Units with lower-than-expected burden show a relatively better outcome for the hazard they faced; units with higher-than-expected burden show the opposite. HNFB is treated as a relative adaptation outcome proxy — a signal to investigate — not as direct causal evidence that adaptation measures succeeded.",
      workflow: [
        { step: "Hazard & forcing", detail: "Event hazard and environmental forcing variables" },
        { step: "Expected burden", detail: "Burden expected given hazard conditions" },
        { step: "Observed burden", detail: "Recorded flood impacts per spatial unit" },
        { step: "HNFB", detail: "Observed vs. expected comparison" },
        { step: "Spatial diagnostics", detail: "Patterns, exposure, interpretation" },
      ],
      diagram: "hnfb",
      implementation: null, // PLACEHOLDER
      findings: null, // PLACEHOLDER: add only once results are final / published
      limitations: [
        "HNFB is relative and diagnostic: a lower-than-expected burden is consistent with adaptation but does not prove it causally.",
        "Departures from expectation can also reflect reporting differences, exposure data uncertainty, or hazard factors not captured in the expected-burden estimate.",
        "Results depend on the spatial unit and event definitions chosen.",
      ],
      technologies: [], // PLACEHOLDER: e.g. Python, R, Google Earth Engine, QGIS
      links: [], // PLACEHOLDER: e.g. { label: "Thesis", href: "..." }
    },
  },
  {
    slug: "climate-risk-intelligence",
    featured: true,
    title: "Climate Risk Intelligence",
    category: "Applied AI / Climate Intelligence",
    cats: ["ai", "geospatial"],
    status: "prototype", // confirm
    year: null,
    role: "Designer & developer",
    visual: "risk",
    summary:
      "An applied-AI workflow that brings climate hazard information and geospatial environmental data together, automates the analysis steps, and supports interpretation of climate-related risk for decisions.",
    focus: [
      "Climate hazard intelligence",
      "Geospatial environmental data",
      "Automated analytical workflows",
      "Decision-support systems",
      "Climate-related risk interpretation",
    ],
    tags: ["Applied AI", "Geospatial data", "Automation", "Decision support"],
    caseStudy: {
      overview:
        "Climate Risk Intelligence explores how hazard data, geospatial context and automated analysis can be combined into a repeatable workflow that helps people interpret climate-related risk — rather than leaving each assessment as a one-off spreadsheet exercise.",
      problem:
        "Climate risk questions usually require pulling together several hazard and environmental datasets, running the same processing steps, and then translating numbers into implications. Much of that work is manual, slow and hard to reproduce.",
      objectives: [
        "Bring climate hazard and geospatial environmental data into one workflow.",
        "Automate repeatable analytical steps.",
        "Support — not replace — expert interpretation of climate-related risk.",
        "Shape outputs for decision support.",
      ],
      data: [],
      methodology:
        "The intended architecture links data ingestion, automated processing and an interpretation layer that turns analytical outputs into decision-ready summaries. The workflow below is conceptual and reflects the design direction of the prototype.",
      workflow: [
        { step: "Hazard data", detail: "Climate hazard sources" },
        { step: "Geospatial context", detail: "Environmental & location layers" },
        { step: "Automated analysis", detail: "Repeatable processing pipeline" },
        { step: "AI-assisted interpretation", detail: "Risk narrative with human review" },
        { step: "Decision support", detail: "Outputs for users" },
      ],
      implementation: null,
      findings: null,
      limitations: [
        "Research prototype: capabilities are still being developed and validated.",
        "AI-generated interpretation must be reviewed by a domain expert before use.",
      ],
      technologies: [],
      links: [],
    },
  },
  {
    slug: "kucatat",
    featured: true,
    title: "Kucatat — Personal Finance Application",
    category: "Full-Stack Development / Product Engineering",
    cats: ["engineering", "ai"],
    status: "in-progress", // confirm
    year: null,
    role: "Product engineer",
    visual: "ledger",
    summary:
      "A personal finance application built end to end: financial data management, transaction processing and automated data extraction, designed around how people actually record their spending.",
    focus: [
      "Financial data management",
      "Transaction processing",
      "Automated data extraction",
      "Application architecture",
      "User-centered software development",
    ],
    tags: ["Full-stack", "Data extraction", "App architecture", "UX"],
    caseStudy: {
      overview:
        "Kucatat (from the Indonesian “ku catat” — “I record it”) is a personal finance application. It is a product-engineering project: designing the data model, the transaction flow and the extraction pipeline that turns raw inputs into structured records.",
      problem:
        "Tracking personal finances fails mostly at the input step: recording transactions by hand is tedious, so people stop. Reducing that friction without losing data quality is the core product problem.",
      objectives: [
        "Model financial data cleanly and consistently.",
        "Process transactions reliably.",
        "Automate extraction of transaction data to reduce manual entry.",
        "Keep the experience simple for everyday users.",
      ],
      data: [],
      methodology:
        "The application is organized as a pipeline from input to insight. The diagram below is a conceptual view of that architecture.",
      workflow: [
        { step: "Input", detail: "Manual entry or source documents" },
        { step: "Extraction", detail: "Automated data extraction" },
        { step: "Processing", detail: "Validation & categorization" },
        { step: "Storage", detail: "Structured financial records" },
        { step: "Views", detail: "Summaries for the user" },
      ],
      implementation: null,
      findings: null,
      limitations: ["In active development; features are subject to change."],
      technologies: [],
      links: [],
    },
  },
  {
    slug: "indonesia-climate-dashboard",
    featured: true,
    title: "Indonesia Climate Dashboard",
    category: "Data Visualization / Geospatial Engineering",
    cats: ["dataviz", "geospatial", "engineering"],
    status: "in-progress", // confirm
    year: null,
    role: "Data visualization & engineering",
    visual: "dashboard",
    summary:
      "An interactive dashboard for communicating climate information across Indonesia — spatial visualization of environmental data built for monitoring and for people who are not climate specialists.",
    focus: [
      "Interactive climate information",
      "Spatial visualization",
      "Environmental data communication",
      "Climate monitoring",
    ],
    tags: ["Dashboard", "Spatial viz", "Climate monitoring"],
    caseStudy: {
      overview:
        "The Indonesia Climate Dashboard makes climate information explorable: maps and charts that let users see spatial patterns across the archipelago instead of reading them from tables.",
      problem:
        "Climate data for Indonesia exists, but it is often locked in formats and portals that are hard for non-specialists to read. Good communication is part of making climate information useful.",
      objectives: [
        "Present climate information interactively.",
        "Visualize spatial patterns across Indonesia.",
        "Support ongoing climate monitoring.",
        "Communicate environmental data clearly to a broad audience.",
      ],
      data: [],
      methodology:
        "A data-to-interface pipeline: source climate data is processed into map- and chart-ready layers that power an interactive front end. The workflow below is conceptual.",
      workflow: [
        { step: "Climate data", detail: "Source datasets" },
        { step: "Processing", detail: "Cleaning & aggregation" },
        { step: "Spatial layers", detail: "Map-ready outputs" },
        { step: "Interactive UI", detail: "Maps, charts, filters" },
      ],
      implementation: null,
      findings: null,
      limitations: [],
      technologies: [],
      links: [],
    },
  },

  // ── MORE WORK ──────────────────────────────────────────────
  {
    slug: "ai-research-audit-engine",
    title: "AI Research Audit Engine",
    category: "Applied AI / Research Tooling",
    cats: ["ai", "engineering"],
    status: "prototype", // confirm
    year: null,
    role: "Designer & developer",
    visual: "audit",
    summary:
      "A research prototype exploring how AI can support a systematic audit of research work — reviewing documents in a structured, repeatable way.",
    focus: ["LLM applications", "Research quality", "Automation"],
    tags: ["LLM", "Automation", "Research tooling"],
    caseStudy: {
      overview:
        "An experiment in using large language models as a structured assistant for auditing research work.",
      problem: null,
      objectives: [],
      data: [],
      methodology: null,
      workflow: [],
      implementation: null,
      findings: null,
      limitations: ["Research prototype; outputs require human review."],
      technologies: [],
      links: [],
    },
  },
  {
    slug: "karhutla-mapping",
    title: "Karhutla Mapping",
    category: "Geospatial / Remote Sensing",
    cats: ["geospatial", "research"],
    status: "prototype", // confirm
    year: null,
    role: "Geospatial analyst",
    visual: "fire",
    summary:
      "Mapping forest and land fires (kebakaran hutan dan lahan, karhutla) in Indonesia with satellite and geospatial data.",
    focus: ["Forest & land fire", "Satellite data", "Spatial mapping"],
    tags: ["Remote sensing", "Fire mapping", "GIS"],
    caseStudy: {
      overview:
        "A geospatial project mapping forest and land fire (karhutla) occurrence in Indonesia using satellite-derived data.",
      problem: null,
      objectives: [],
      data: [],
      methodology: null,
      workflow: [],
      implementation: null,
      findings: null,
      limitations: [],
      technologies: [],
      links: [],
    },
  },
  {
    slug: "indramayu-drought-tvdi",
    title: "Indramayu 2018 Drought Mapping (TVDI)",
    category: "Remote Sensing / Climatology",
    cats: ["geospatial", "research"],
    status: "completed",
    year: null, // PLACEHOLDER: year of the course project
    role: "Team member — Project-Based Learning, Tropical Climatology",
    visual: "drought",
    summary:
      "Processed Landsat-8 imagery to map the 2018 drought in Indramayu using the Temperature Vegetation Dryness Index (TVDI) in ArcGIS.",
    focus: ["Drought mapping", "Landsat-8", "TVDI"],
    tags: ["Landsat-8", "TVDI", "ArcGIS"],
    caseStudy: {
      overview:
        "A project-based learning assignment in Tropical Climatology: mapping the 2018 drought in Indramayu, West Java, from Landsat-8 imagery using the Temperature Vegetation Dryness Index.",
      problem:
        "Station data alone cannot show where drought stress is spatially concentrated. Satellite indices such as TVDI estimate surface dryness from the relationship between land surface temperature and vegetation.",
      objectives: ["Derive TVDI from Landsat-8 imagery.", "Map drought conditions across Indramayu for 2018."],
      data: [{ name: "Landsat-8 imagery", source: "USGS", period: "2018", resolution: "30 m (OLI) / 100 m (TIRS, resampled)" }],
      methodology:
        "TVDI is computed from the land surface temperature – NDVI feature space: each pixel is positioned between a ‘wet edge’ and a ‘dry edge’, giving an index from wet (0) to dry (1).",
      workflow: [
        { step: "Landsat-8", detail: "Optical & thermal bands" },
        { step: "NDVI & LST", detail: "Vegetation index, surface temperature" },
        { step: "Dry / wet edges", detail: "LST–NDVI feature space" },
        { step: "TVDI map", detail: "Dryness classes in ArcGIS" },
      ],
      implementation: null,
      findings: null,
      limitations: ["Coursework project; single-year analysis."],
      technologies: ["ArcGIS", "Landsat-8"],
      links: [],
    },
  },
  {
    slug: "north-sumatra-rainfall-clusters",
    title: "North Sumatra Rainfall Station Clustering",
    category: "Climatology / Statistical Analysis",
    cats: ["research", "dataviz"],
    status: "completed",
    year: null, // PLACEHOLDER
    role: "Intern — BMKG",
    visual: "clusters",
    summary:
      "Cluster analysis of rainfall station data across North Sumatra during an internship at BMKG, alongside daily observation and recording of climate parameters.",
    focus: ["Cluster analysis", "Rainfall regimes", "Station data"],
    tags: ["Cluster analysis", "Rainfall data", "Statistics"],
    caseStudy: {
      overview:
        "During an internship at BMKG (Indonesia's Agency for Meteorology, Climatology and Geophysics), I carried out a cluster analysis of rainfall station data across North Sumatra and assisted with daily observation and recording of more than five climate parameters.",
      problem: null,
      objectives: ["Group rainfall stations in North Sumatra by similarity of their rainfall data."],
      data: [{ name: "Rainfall station records", source: "BMKG", period: null, resolution: "Station" }],
      methodology: null,
      workflow: [],
      implementation: null,
      findings: null,
      limitations: [],
      technologies: [],
      links: [],
    },
  },
  {
    slug: "bnpb-flood-data-validation",
    title: "Flood Event Data Validation",
    category: "Disaster Data / Data Quality",
    cats: ["dataviz", "research"],
    status: "completed",
    year: null, // PLACEHOLDER
    role: "Intern — Data & Information Division, PI-Area",
    visual: "validation",
    summary:
      "Tabulated and analysed 238 flood events to test the accuracy of flood information on the BNPB disaster dashboard.",
    focus: ["Data validation", "Flood events", "Disaster information"],
    tags: ["Data validation", "Disaster data", "Flood"],
    caseStudy: {
      overview:
        "An internship task at PI-Area's Data and Information Division: tabulating and analysing 238 flood event records to check the accuracy of flood information shown on the BNPB (National Disaster Management Agency) disaster dashboard.",
      problem:
        "Disaster dashboards are only as useful as the records behind them. Checking reported flood events against other information helps identify where public disaster data may be incomplete or inaccurate.",
      objectives: ["Compile flood event records into a consistent table.", "Assess the accuracy of the dashboard's flood information."],
      data: [{ name: "Flood event records (238 events)", source: "BNPB disaster dashboard", period: null, resolution: "Event" }],
      methodology: null,
      workflow: [],
      implementation: null,
      findings: null,
      limitations: [],
      technologies: [],
      links: [],
    },
  },
  {
    slug: "campus-carbon-capstone",
    title: "Campus Carbon Emissions — Capstone",
    category: "Sustainability / Capstone",
    cats: ["research"],
    status: "completed",
    year: "2023",
    role: "Team member — Meteorology capstone",
    visual: "carbon",
    summary:
      "Capstone project in Meteorology contributing to solutions for carbon emissions in the campus environment.",
    focus: ["Carbon emissions", "Campus sustainability"],
    tags: ["Sustainability", "Emissions"],
    caseStudy: {
      overview: "A 2023 capstone project in Meteorology addressing carbon emissions in the campus environment.",
      problem: null,
      objectives: [],
      data: [],
      methodology: null,
      workflow: [],
      implementation: null,
      findings: null,
      limitations: [],
      technologies: [],
      links: [],
    },
  },
];
