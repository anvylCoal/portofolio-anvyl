// ─────────────────────────────────────────────────────────────
// RESEARCH & PUBLICATIONS
//
// status: "published" | "submitted" | "ongoing" | "unpublished" | "contribution"
//   "contribution" = contributed to an institutional document
//   (not a personal publication).
// year:   string or null (null renders a "year — to confirm" placeholder)
// link:   { label, href } or null. Use a DOI URL when available.
//
// Template for a journal article:
// {
//   title: "…",
//   type: "Journal article",
//   status: "published",
//   year: "2026",
//   venue: "Journal name, vol(issue), pages",
//   domain: "Urban climate",
//   abstract: "…",
//   link: { label: "DOI", href: "https://doi.org/…" },
// },
// ─────────────────────────────────────────────────────────────

export const researchStatuses = {
  published: "Published",
  submitted: "Submitted",
  ongoing: "Ongoing",
  unpublished: "Unpublished",
  contribution: "Contribution",
};

export const research = [
  {
    title: "Hazard-normalized flood burden as a relative adaptation outcome proxy for Jakarta", // PLACEHOLDER: confirm working title
    type: "Thesis / ongoing research",
    status: "ongoing",
    year: null,
    venue: null,
    domain: "Urban flood adaptation · Geospatial analytics",
    abstract:
      "Develops a hazard-normalized flood burden (HNFB) diagnostic that compares observed flood burden with the burden expected from hazard conditions, read alongside environmental forcing and population exposure. HNFB is framed as a relative adaptation outcome proxy, not causal evidence of adaptation success.",
    link: { label: "Project notes", href: "projects/jakarta-urban-flood-adaptation/" },
  },
  {
    title: "Indonesia National Adaptation Plan (NAP) framework",
    type: "Policy framework — drafting team",
    status: "contribution",
    year: null,
    venue: "Prepared for the UNFCCC process",
    domain: "Climate adaptation policy",
    abstract:
      "Member of the drafting team for Indonesia's NAP framework while working as a project assistant at PI-Area.",
    link: null,
  },
  {
    title: "Biennial Transparency Report (BTR) to the UNFCCC",
    type: "National report — writing support",
    status: "contribution",
    year: null,
    venue: "UNFCCC",
    domain: "Climate transparency",
    abstract: "Helped write sections of Indonesia's Biennial Transparency Report to the UNFCCC.",
    link: null,
  },
  {
    title: "Policy adoption for a Loss and Damage framework in Indonesia",
    type: "Policy drafting — assistance",
    status: "contribution",
    year: null,
    venue: null,
    domain: "Loss & damage",
    abstract: "Assisted in drafting policy adoption material for a Loss and Damage framework in Indonesia.",
    link: null,
  },
  {
    title: "Accuracy of flood information on the BNPB disaster dashboard",
    type: "Internship analysis",
    status: "unpublished",
    year: null,
    venue: "PI-Area, Data & Information Division",
    domain: "Disaster data quality",
    abstract: "Tabulation and analysis of 238 flood events to test the accuracy of flood information shown on the BNPB disaster dashboard.",
    link: { label: "Project", href: "projects/bnpb-flood-data-validation/" },
  },
  {
    title: "Cluster analysis of rainfall stations in North Sumatra",
    type: "Internship report",
    status: "unpublished",
    year: null,
    venue: "BMKG",
    domain: "Climatology · Statistics",
    abstract: "Grouping rainfall observation stations across North Sumatra by similarity in their rainfall data.",
    link: { label: "Project", href: "projects/north-sumatra-rainfall-clusters/" },
  },
  {
    title: "Mapping the 2018 Indramayu drought with Landsat-8 TVDI",
    type: "Course project (Tropical Climatology)",
    status: "unpublished",
    year: null,
    venue: "IPB University",
    domain: "Remote sensing · Drought",
    abstract: "Landsat-8 imagery processed in ArcGIS to derive the Temperature Vegetation Dryness Index and map drought across Indramayu in 2018.",
    link: { label: "Project", href: "projects/indramayu-drought-tvdi/" },
  },
  {
    title: "Program Kreativitas Mahasiswa — Gagasan Futuristik Tertulis", // PLACEHOLDER: add proposal title
    type: "Funded student research proposal",
    status: "unpublished",
    year: "2022",
    venue: "Funded by IPB University",
    domain: "Student research",
    abstract: "A written futuristic-idea proposal selected for funding under IPB's Student Creativity Program (PKM-GFT).",
    link: null,
  },
];
