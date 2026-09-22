// Repository data — sorted by most recently pushed.
// Categories, descriptions, and private flags are curated; everything else mirrors the GitHub API.
window.REPOS = [
  {
    name: "ed-cotton-growth-dashboard",
    description: "Cotton × Microcystis Field Log — single-page web app for Emma's cotton trial. Type the day's numbers, download a clean Excel workbook; weather auto-fills from plot coordinates. Replaces a fragile R + Power Query + VBA-macro workflow.",
    category: "Research",
    language: "HTML",
    pushedAt: "2026-09-21T00:00:00Z",
    repoUrl: "https://github.com/AidanJMeyers/ed-cotton-growth-dashboard",
    liveUrl: "https://aidanjmeyers.github.io/ed-cotton-growth-dashboard/",
    private: false
  },
  {
    name: "PSY395-Lecture-Material",
    description: "PSY 395 · Psychology of Aging (Dr. Lindsey Held, Rollins Fall 2026) study dashboard — per-quiz blocks built directly from the annotated lecture slides. Quizzes 1 & 2 built; Q3–Q5 queued.",
    category: "Study & Exam Prep",
    language: "JavaScript",
    pushedAt: "2026-09-21T00:00:00Z",
    repoUrl: "https://github.com/AidanJMeyers/PSY395-Lecture-Material",
    liveUrl: "https://aidanjmeyers.github.io/PSY395-Lecture-Material/",
    private: false
  },
  {
    name: "breathe-cc-comp-dashboard",
    description: "Private participant compensation & enrollment dashboard for the BREATHE-CC cohort study. Authenticated access only.",
    category: "Research",
    language: "Python",
    pushedAt: "2026-09-21T00:00:00Z",
    repoUrl: "https://github.com/AidanJMeyers/breathe-cc-comp-dashboard",
    liveUrl: "https://aidanjmeyers.github.io/breathe-cc-comp-dashboard/",
    private: true
  },
  {
    name: "IEI-thesis-dashboard",
    description: "Thesis Command Center — 33-week progress hub for the Rollins honors thesis \"Environmental Exposure and Childhood Asthma Outcomes: Developing an Integrated Exposure Index Using the BREATHE-CC Cohort.\" 12 graded components, 126 tasks, 27 sponsor meetings.",
    category: "Research",
    language: "TypeScript",
    pushedAt: "2026-09-10T00:00:00Z",
    repoUrl: "https://github.com/AidanJMeyers/IEI-thesis-dashboard",
    liveUrl: "https://aidanjmeyers.github.io/IEI-thesis-dashboard/",
    private: false
  },
  {
    name: "psych-work-exam1",
    description: "PSY 319 (Psychology of Work) Exam 1 study dashboard — Chapters 1–4 + 6 of Truxillo, Bauer & Erdogan. 76 study blocks, 217 vocab, 330+ practice questions plus an 80-item practice exam.",
    category: "Study & Exam Prep",
    language: "JavaScript",
    pushedAt: "2026-08-26T12:49:54Z",
    repoUrl: "https://github.com/AidanJMeyers/psych-work-exam1",
    liveUrl: "https://aidanjmeyers.github.io/psych-work-exam1/",
    private: false
  },
  {
    name: "coastal-bend-aq",
    description: "Coastal Bend Air Quality Pipeline — reproducible TCEQ TAMIS ingest for the 11-county Coastal Bend region (2015–2025). Melaram Lab, PI Dr. Rajesh Melaram.",
    category: "Research",
    language: "Python",
    pushedAt: "2026-09-20T00:00:00Z",
    repoUrl: "https://github.com/AidanJMeyers/coastal-bend-aq",
    liveUrl: "https://aidanjmeyers.github.io/coastal-bend-aq/",
    private: false
  },
  {
    name: "ats-portal",
    description: "PSM Generator for Affordable Tutoring Solutions — single-page app that builds Personal Study Material assignments for SAT students, tracks practice-exam scores, and visualizes per-student domain coverage. Collaborator repo (owned by kiranshay).",
    category: "Tools",
    language: "HTML",
    pushedAt: "2026-08-17T17:55:18Z",
    repoUrl: "https://github.com/kiranshay/ats-portal",
    liveUrl: "https://psm-generator.web.app",
    private: false
  },
  {
    name: "c4c-strategic-planning",
    description: "Real-time multi-user feedback board for the Counselors for Change board's strategic planning session — vanilla JS + Supabase backend.",
    category: "Advocacy",
    language: "HTML",
    pushedAt: "2026-07-14T23:44:39Z",
    repoUrl: "https://github.com/AidanJMeyers/c4c-strategic-planning",
    liveUrl: "https://aidanjmeyers.github.io/c4c-strategic-planning/",
    private: false
  },
  {
    name: "MCAT-dashboard",
    description: "Content-complete interactive MCAT study dashboard covering all seven disciplines — reviewed / confidence / notes per block, built from Kaplan MCAT Review materials.",
    category: "Study & Exam Prep",
    language: "JavaScript",
    pushedAt: "2026-06-24T13:05:25Z",
    repoUrl: "https://github.com/AidanJMeyers/MCAT-dashboard",
    liveUrl: "https://aidanjmeyers.github.io/MCAT-dashboard/",
    private: false
  },
  {
    name: "aa-apps-tracking",
    description: "Master's Anesthesiologist Assistant program application tracker for the 2026-2027 cycle — tracks 27 CAAHEP-accredited programs, prerequisites, deadlines, LORs, and essays. Data stays in-browser.",
    category: "Tools",
    language: "JavaScript",
    pushedAt: "2026-05-19T04:11:08Z",
    repoUrl: "https://github.com/AidanJMeyers/aa-apps-tracking",
    liveUrl: "https://aidanjmeyers.github.io/aa-apps-tracking/",
    private: false
  },
  {
    name: "breathe-cc-documentation",
    description: "Public documentation site for the BREATHE-CC pediatric respiratory cohort study at the Melaram Lab — protocol, methods, and team-facing references.",
    category: "Research",
    language: "JavaScript",
    pushedAt: "2026-05-18T09:44:16Z",
    repoUrl: "https://github.com/AidanJMeyers/breathe-cc-documentation",
    liveUrl: "https://aidanjmeyers.github.io/breathe-cc-documentation/",
    private: false
  },
  {
    name: "breathe-cc-data-summary",
    description: "Private interim data summary for the BREATHE-CC cohort study — internal reporting only.",
    category: "Research",
    language: null,
    pushedAt: "2026-05-18T09:20:06Z",
    repoUrl: "https://github.com/AidanJMeyers/breathe-cc-data-summary",
    liveUrl: "",
    private: true
  },
  {
    name: "ap-csp-review",
    description: "AP Computer Science Principles review dashboard built for an ATS tutoring client — concept walkthroughs and practice items.",
    category: "Tutoring",
    language: "JavaScript",
    pushedAt: "2026-05-14T01:56:47Z",
    repoUrl: "https://github.com/AidanJMeyers/ap-csp-review",
    liveUrl: "https://aidanjmeyers.github.io/ap-csp-review/",
    private: false
  },
  {
    name: "south-texas-aq-pipeline",
    description: "Python data pipeline for the South Texas Air Quality ML Analysis project — TCEQ/EPA ingestion, weather merge, and ML feature prep.",
    category: "Research",
    language: "Python",
    pushedAt: "2026-07-09T02:18:39Z",
    repoUrl: "https://github.com/AidanJMeyers/south-texas-aq-pipeline",
    liveUrl: "https://aidanjmeyers.github.io/south-texas-aq-pipeline/",
    private: false
  },
  {
    name: "ats-website",
    description: "Source for affordabletutoringsolutions.org — the public-facing website for Affordable Tutoring Solutions, Inc.",
    category: "Tools",
    language: null,
    pushedAt: "2026-05-11T18:01:35Z",
    repoUrl: "https://github.com/AidanJMeyers/ats-website",
    liveUrl: "https://affordabletutoringsolutions.org",
    private: false
  },
  {
    name: "bch-final-prep",
    description: "Interactive study dashboard for the Biochemistry final exam — concept maps, practice problems, and visual reviews of metabolism and enzyme kinetics.",
    category: "Study & Exam Prep",
    language: "JavaScript",
    pushedAt: "2026-05-05T13:07:44Z",
    repoUrl: "https://github.com/AidanJMeyers/bch-final-prep",
    liveUrl: "https://aidanjmeyers.github.io/bch-final-prep/",
    private: false
  },
  {
    name: "my-repos-hub",
    description: "This site — a single landing page indexing every repository on my GitHub.",
    category: "Tools",
    language: "CSS",
    pushedAt: "2026-05-18T14:51:57Z",
    repoUrl: "https://github.com/AidanJMeyers/my-repos-hub",
    liveUrl: "https://aidanjmeyers.github.io/my-repos-hub/",
    private: false
  },
  {
    name: "psychoactive-examIV",
    description: "Exam IV review hub for Psychoactive Pharmacology — drug class summaries, mechanism of action visuals, and recall practice.",
    category: "Study & Exam Prep",
    language: "JavaScript",
    pushedAt: "2026-05-03T19:42:48Z",
    repoUrl: "https://github.com/AidanJMeyers/psychoactive-examIV",
    liveUrl: "https://aidanjmeyers.github.io/psychoactive-examIV/",
    private: false
  },
  {
    name: "Bio-EOC-Prep",
    description: "End-of-Course Biology review site — built for tutoring clients prepping for the state EOC exam.",
    category: "Tutoring",
    language: "JavaScript",
    pushedAt: "2026-05-03T19:17:59Z",
    repoUrl: "https://github.com/AidanJMeyers/Bio-EOC-Prep",
    liveUrl: "https://aidanjmeyers.github.io/Bio-EOC-Prep/",
    private: false
  },
  {
    name: "Geometry-EOC-Prep",
    description: "Geometry End-of-Course study guide with worked examples, theorems, and timed practice sets for tutoring students.",
    category: "Tutoring",
    language: "JavaScript",
    pushedAt: "2026-05-03T18:54:11Z",
    repoUrl: "https://github.com/AidanJMeyers/Geometry-EOC-Prep",
    liveUrl: "https://aidanjmeyers.github.io/Geometry-EOC-Prep/",
    private: false
  },
  {
    name: "connor-ged",
    description: "Personalized GED prep dashboard for a tutoring student — covers all four subject areas with adaptive practice.",
    category: "Tutoring",
    language: "JavaScript",
    pushedAt: "2026-04-29T03:55:35Z",
    repoUrl: "https://github.com/AidanJMeyers/connor-ged",
    liveUrl: "https://aidanjmeyers.github.io/connor-ged/",
    private: false
  },
  {
    name: "south-texas-aq-results",
    description: "Results, figures, and write-ups from the South Texas air quality analysis — companion to the pipeline repo.",
    category: "Research",
    language: null,
    pushedAt: "2026-04-29T02:18:53Z",
    repoUrl: "https://github.com/AidanJMeyers/south-texas-aq-results",
    liveUrl: "",
    private: false
  },
  {
    name: "pchem-final",
    description: "Final exam dashboard for Physical Chemistry (CHM 305) — thermodynamics, kinetics, and quantum review.",
    category: "Study & Exam Prep",
    language: "JavaScript",
    pushedAt: "2026-04-29T01:59:26Z",
    repoUrl: "https://github.com/AidanJMeyers/pchem-final",
    liveUrl: "https://aidanjmeyers.github.io/pchem-final/",
    private: false
  },
  {
    name: "pchem-exam4",
    description: "Exam 4 review for Physical Chemistry — focused on the chapters covered in the fourth exam block.",
    category: "Study & Exam Prep",
    language: "JavaScript",
    pushedAt: "2026-04-26T15:28:23Z",
    repoUrl: "https://github.com/AidanJMeyers/pchem-exam4",
    liveUrl: "https://aidanjmeyers.github.io/pchem-exam4/",
    private: false
  },
  {
    name: "bch-exam-4",
    description: "Biochemistry Exam 4 review hub — practice problems and concept summaries.",
    category: "Study & Exam Prep",
    language: "JavaScript",
    pushedAt: "2026-04-23T14:20:53Z",
    repoUrl: "https://github.com/AidanJMeyers/bch-exam-4",
    liveUrl: "https://aidanjmeyers.github.io/bch-exam-4/",
    private: false
  },
  {
    name: "MA-Pilot-Exam23",
    description: "Medical Assistant pilot Exam 23 review — built for an ATS tutoring client preparing for certification.",
    category: "Tutoring",
    language: "JavaScript",
    pushedAt: "2026-04-23T00:55:31Z",
    repoUrl: "https://github.com/AidanJMeyers/MA-Pilot-Exam23",
    liveUrl: "https://aidanjmeyers.github.io/MA-Pilot-Exam23/",
    private: false
  },
  {
    name: "ats-email-center",
    description: "Internal email center for Affordable Tutoring Solutions — branded templates, workflows, and a TypeScript-based UI.",
    category: "Tools",
    language: "TypeScript",
    pushedAt: "2026-04-20T02:01:38Z",
    repoUrl: "https://github.com/AidanJMeyers/ats-email-center",
    liveUrl: "https://aidanjmeyers.github.io/ats-email-center/",
    private: false
  },
  {
    name: "MA-chem-exam3",
    description: "Medical Assistant chemistry Exam 3 review — concept walkthroughs and practice items for an ATS client.",
    category: "Tutoring",
    language: "JavaScript",
    pushedAt: "2026-04-19T16:47:23Z",
    repoUrl: "https://github.com/AidanJMeyers/MA-chem-exam3",
    liveUrl: "https://aidanjmeyers.github.io/MA-chem-exam3/",
    private: false
  },
  {
    name: "c4c-posters-for-change",
    description: "Posters-for-Change campaign site for Counselors for Change — advocacy and outreach materials.",
    category: "Advocacy",
    language: "JavaScript",
    pushedAt: "2026-04-15T02:02:53Z",
    repoUrl: "https://github.com/AidanJMeyers/c4c-posters-for-change",
    liveUrl: "https://aidanjmeyers.github.io/c4c-posters-for-change/",
    private: false
  },
  {
    name: "honors-thesis-dashboard",
    description: "Interactive dashboard for the Interdisciplinary Honors Thesis at Rollins College — exposure-outcome analysis (NCI / IEI).",
    category: "Research",
    language: "HTML",
    pushedAt: "2026-04-13T19:18:58Z",
    repoUrl: "https://github.com/AidanJMeyers/honors-thesis-dashboard",
    liveUrl: "https://aidanjmeyers.github.io/honors-thesis-dashboard/",
    private: false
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
