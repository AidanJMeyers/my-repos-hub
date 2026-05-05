// Repository data — sorted by most recently pushed.
// Categories and descriptions are curated; everything else comes from the GitHub API.
window.REPOS = [
  {
    name: "bch-final-prep",
    description: "Interactive study dashboard for the Biochemistry final exam — concept maps, practice problems, and visual reviews of metabolism and enzyme kinetics.",
    category: "Study & Exam Prep",
    language: "JavaScript",
    pushedAt: "2026-05-03T22:26:59Z",
    repoUrl: "https://github.com/AidanJMeyers/bch-final-prep",
    liveUrl: "https://aidanjmeyers.github.io/bch-final-prep/"
  },
  {
    name: "psychoactive-examIV",
    description: "Exam IV review hub for Psychoactive Pharmacology — drug class summaries, mechanism of action visuals, and recall practice.",
    category: "Study & Exam Prep",
    language: "JavaScript",
    pushedAt: "2026-05-03T19:42:48Z",
    repoUrl: "https://github.com/AidanJMeyers/psychoactive-examIV",
    liveUrl: "https://aidanjmeyers.github.io/psychoactive-examIV/"
  },
  {
    name: "Bio-EOC-Prep",
    description: "End-of-Course Biology review site — built for tutoring clients prepping for the state EOC exam.",
    category: "Tutoring",
    language: "JavaScript",
    pushedAt: "2026-05-03T19:17:59Z",
    repoUrl: "https://github.com/AidanJMeyers/Bio-EOC-Prep",
    liveUrl: "https://aidanjmeyers.github.io/Bio-EOC-Prep/"
  },
  {
    name: "Geometry-EOC-Prep",
    description: "Geometry End-of-Course study guide with worked examples, theorems, and timed practice sets for tutoring students.",
    category: "Tutoring",
    language: "JavaScript",
    pushedAt: "2026-05-03T18:54:11Z",
    repoUrl: "https://github.com/AidanJMeyers/Geometry-EOC-Prep",
    liveUrl: "https://aidanjmeyers.github.io/Geometry-EOC-Prep/"
  },
  {
    name: "south-texas-aq-pipeline",
    description: "Python data pipeline for the South Texas Air Quality ML Analysis project — TCEQ/EPA ingestion, weather merge, and ML feature prep.",
    category: "Research",
    language: "Python",
    pushedAt: "2026-04-29T17:11:07Z",
    repoUrl: "https://github.com/AidanJMeyers/south-texas-aq-pipeline",
    liveUrl: "https://aidanjmeyers.github.io/south-texas-aq-pipeline/"
  },
  {
    name: "connor-ged",
    description: "Personalized GED prep dashboard for a tutoring student — covers all four subject areas with adaptive practice.",
    category: "Tutoring",
    language: "JavaScript",
    pushedAt: "2026-04-29T03:55:35Z",
    repoUrl: "https://github.com/AidanJMeyers/connor-ged",
    liveUrl: "https://aidanjmeyers.github.io/connor-ged/"
  },
  {
    name: "south-texas-aq-results",
    description: "Results, figures, and write-ups from the South Texas air quality analysis — companion to the pipeline repo.",
    category: "Research",
    language: null,
    pushedAt: "2026-04-29T02:18:53Z",
    repoUrl: "https://github.com/AidanJMeyers/south-texas-aq-results",
    liveUrl: ""
  },
  {
    name: "pchem-final",
    description: "Final exam dashboard for Physical Chemistry (CHM 305) — thermodynamics, kinetics, and quantum review.",
    category: "Study & Exam Prep",
    language: "JavaScript",
    pushedAt: "2026-04-29T01:59:26Z",
    repoUrl: "https://github.com/AidanJMeyers/pchem-final",
    liveUrl: "https://aidanjmeyers.github.io/pchem-final/"
  },
  {
    name: "pchem-exam4",
    description: "Exam 4 review for Physical Chemistry — focused on the chapters covered in the fourth exam block.",
    category: "Study & Exam Prep",
    language: "JavaScript",
    pushedAt: "2026-04-26T15:28:23Z",
    repoUrl: "https://github.com/AidanJMeyers/pchem-exam4",
    liveUrl: "https://aidanjmeyers.github.io/pchem-exam4/"
  },
  {
    name: "bch-exam-4",
    description: "Biochemistry Exam 4 review hub — practice problems and concept summaries.",
    category: "Study & Exam Prep",
    language: "JavaScript",
    pushedAt: "2026-04-23T14:20:53Z",
    repoUrl: "https://github.com/AidanJMeyers/bch-exam-4",
    liveUrl: "https://aidanjmeyers.github.io/bch-exam-4/"
  },
  {
    name: "MA-Pilot-Exam23",
    description: "Medical Assistant pilot Exam 23 review — built for an ATS tutoring client preparing for certification.",
    category: "Tutoring",
    language: "JavaScript",
    pushedAt: "2026-04-23T00:55:31Z",
    repoUrl: "https://github.com/AidanJMeyers/MA-Pilot-Exam23",
    liveUrl: "https://aidanjmeyers.github.io/MA-Pilot-Exam23/"
  },
  {
    name: "ats-email-center",
    description: "Internal email center for Affordable Tutoring Solutions — branded templates, workflows, and a TypeScript-based UI.",
    category: "Tools",
    language: "TypeScript",
    pushedAt: "2026-04-20T02:01:38Z",
    repoUrl: "https://github.com/AidanJMeyers/ats-email-center",
    liveUrl: "https://aidanjmeyers.github.io/ats-email-center/"
  },
  {
    name: "MA-chem-exam3",
    description: "Medical Assistant chemistry Exam 3 review — concept walkthroughs and practice items for an ATS client.",
    category: "Tutoring",
    language: "JavaScript",
    pushedAt: "2026-04-19T16:47:23Z",
    repoUrl: "https://github.com/AidanJMeyers/MA-chem-exam3",
    liveUrl: "https://aidanjmeyers.github.io/MA-chem-exam3/"
  },
  {
    name: "c4c-posters-for-change",
    description: "Posters-for-Change campaign site for Chemists for Change — advocacy and outreach materials.",
    category: "Advocacy",
    language: "JavaScript",
    pushedAt: "2026-04-15T02:02:53Z",
    repoUrl: "https://github.com/AidanJMeyers/c4c-posters-for-change",
    liveUrl: "https://aidanjmeyers.github.io/c4c-posters-for-change/"
  },
  {
    name: "honors-thesis-dashboard",
    description: "Interactive dashboard for the Interdisciplinary Honors Thesis at Rollins College — exposure-outcome analysis (NCI / IEI).",
    category: "Research",
    language: "HTML",
    pushedAt: "2026-04-13T19:18:58Z",
    repoUrl: "https://github.com/AidanJMeyers/honors-thesis-dashboard",
    liveUrl: "https://aidanjmeyers.github.io/honors-thesis-dashboard/"
  },
  {
    name: "my-repos-hub",
    description: "This site — a single landing page for every repository on my GitHub.",
    category: "Tools",
    language: "HTML",
    pushedAt: "2026-05-05T10:42:53Z",
    repoUrl: "https://github.com/AidanJMeyers/my-repos-hub",
    liveUrl: "https://aidanjmeyers.github.io/my-repos-hub/"
  }
];

// GitHub language colors (subset matching the languages in this hub)
window.LANG_COLORS = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python:     "#3572A5",
  HTML:       "#e34c26",
  CSS:        "#563d7c",
  SAS:        "#B34936"
};

// Category accent colors — blue-forward palette anchored on the brand color #004a79
window.CATEGORY_COLORS = {
  "Study & Exam Prep": { accent: "#004a79", soft: "#eaf2f9" },  /* primary brand blue */
  "Tutoring":          { accent: "#1c628f", soft: "#e6effa" },  /* mid blue — ATS lane */
  "Research":          { accent: "#0d6e6e", soft: "#e0f2f1" },  /* deep teal — Melaram lane */
  "Tools":             { accent: "#6b46c1", soft: "#f1ecfb" },  /* violet complement */
  "Advocacy":          { accent: "#be185d", soft: "#fce7f0" }   /* rose accent */
};
