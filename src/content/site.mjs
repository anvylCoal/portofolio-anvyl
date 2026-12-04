// ─────────────────────────────────────────────────────────────
// SITE CONFIG — edit this file to update identity and links.
// Anything marked PLACEHOLDER should be confirmed or replaced.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Rifky Husaini",
  initials: "RH",
  role: "Applied Climatologist",

  positioning: ["Climate & Sustainability", "Data & Applied AI", "Strategic Research"],

  headline: {
    // The part in `emphasis` is set in the editorial serif.
    lead: "Turning complex climate & sustainability challenges into",
    emphasis: "actionable solutions.",
  },

  intro:
    "I work at the intersection of applied climatology, geospatial analytics, data science, and emerging AI technologies to understand environmental challenges and develop practical, data-driven solutions.",

  location: "Dramaga, Bogor — Indonesia",
  // Approximate coordinates of Dramaga, Bogor (used as a decorative locator).
  coordinates: "06°33′ S · 106°43′ E",

  // Absolute URL of the deployed site (used for canonical + Open Graph tags).
  // PLACEHOLDER: change if you use a custom domain.
  url: "https://anvylcoal.github.io/portofolio-anvyl/",

  email: "rifkyhusainirifky@gmail.com",
  linkedin: "https://www.linkedin.com/in/rifkyhusaini",
  // PLACEHOLDER: inferred from the repository owner — confirm this is your profile.
  github: "https://github.com/anvylCoal",

  cv: {
    // Web CV (printable). Always available.
    page: "cv/",
    // PLACEHOLDER: drop a PDF at assets/cv/Rifky-Husaini-CV.pdf and set this to
    // "assets/cv/Rifky-Husaini-CV.pdf" to make "Download CV" download the file.
    pdf: null,
  },

  // Only set this if it is genuinely true, e.g.
  // { label: "Open to research collaborations" }
  availability: null,

  // Shown in the About section. Keep it short and factual.
  about: [
    "I trained in Applied Meteorology at IPB University, where I learned to treat climate as something measured, modelled and argued over with evidence. Since then my work has moved between climate data analysis, policy support and building the software that makes analysis repeatable.",
    "I have supported national climate documents — Indonesia's National Adaptation Plan framework and the Biennial Transparency Report to the UNFCCC — and worked hands-on with national flood-event records and station climate observations during internships at PI-Area and BMKG. My current research looks at urban flood adaptation in Jakarta.",
    "What connects all of it: taking a messy environmental question, finding the data that can actually speak to it, and turning the result into something a decision-maker can use.",
  ],

  interests: [
    "Urban flood risk and adaptation",
    "Climate risk diagnostics",
    "Geospatial and remote-sensing workflows",
    "AI-assisted climate and research tooling",
    "Evidence for adaptation policy",
  ],
};
