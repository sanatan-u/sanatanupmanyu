// Single composition point for the résumé.
//
// Everything here is derived from the same content files that drive the rest of
// the site (experience, education, publications, platforms, …). Edit those and
// the /resume page and the generated /resume.pdf both update together. Only the
// fields that are genuinely résumé-specific (summary, scope band, competency
// matrix, curated selected work, full toolset, contact block) live in this file.

import { site } from "./site";
import { experience, education, type Role } from "./experience";
import { publicationGroups, patents } from "./publications";
import { platforms, type Platform } from "./platforms";
import { products } from "./products";
import { talks } from "./speaking";

export const resumeContact = {
  name: site.name,
  label:
    "AI for Biomedicine — Hypothesis to Patient · Platform & Data-Science Executive · GenAI · Knowledge Graphs · Regulatory AI",
  location: site.location,
  email: site.emails.personal,
  linkedin: site.linkedin,
  website: site.url,
} as const;

export const resumeSummary =
  "Data-science and technology executive with 18+ years spanning wet-lab biology, AI/ML engineering, and cross-border leadership across pharma, biotech, and consumer health. Leads data science and AI product delivery across drug discovery, clinical development and regulatory. Architected the AlphaMeld® Operating System, which compresses hypothesis-to-insight cycles from months to weeks, and built QuriousRI from concept into a regulatory platform that now performs CTD dossier authoring and per-section market-entry gap assessment across Modules 2–5 and 12+ agencies. Differentiated by the rare combination of bench-level molecular biology, production AI engineering, and regulatory fluency — the span required to take a decision from target hypothesis through trial design to a filed dossier.";

export type ScopeItem = { label: string; value: string };

/** Executive scope band — the at-a-glance facts a hiring board reads first. */
export const resumeScope: ScopeItem[] = [
  {
    label: "Executive Scope",
    value:
      "Site Head & Head of Data Sciences, Basel (AlphaMeld) · Co-Founder (Apxora) · Co-Founder & CTO (Artixio) · Advisory board seat (RenaissThera)",
  },
  {
    label: "Org & Ventures",
    value:
      "3 companies co-founded · Basel site delivery accountability · data-science teams built and led since 2010",
  },
  {
    label: "Products Shipped",
    value:
      "5+ production platforms · transformer NLP, graph-neural and generative models in production · regulatory coverage across 12+ global agencies",
  },
  {
    label: "Client Base",
    value:
      "Publicly announced collaborations with Kyowa Kirin, Shionogi, GSK Consumer Healthcare, and Ono Pharmaceutical · further engagements with top-tier global pharma (confidential)",
  },
  {
    label: "Evidence & Standing",
    value:
      "1 peer-reviewed journal paper · 3 conference abstracts · 1 conference poster · 2 patent applications (co-inventor) · speaker, panelist and startup presenter at industry events (GlobalBioIndia, Basel Data Science & AI Meetup, Web Summit, Microsoft AI Tour)",
  },
  {
    label: "Domain Span",
    value:
      "Target discovery → MOA & target validation → trial design and digital twins → regulatory dossier and market entry",
  },
];

export type Competency = { label: string; items: string[] };

export const resumeCompetencies: Competency[] = [
  {
    label: "Executive Leadership",
    items: [
      "Site management",
      "Org building & hiring",
      "Cross-border teams",
      "Board & advisory",
      "Change management",
    ],
  },
  {
    label: "Strategy & Commercial",
    items: [
      "Product vision & roadmap",
      "Client & partner engagement",
      "Business-development enablement",
      "New revenue channels",
      "Agile delivery",
    ],
  },
  {
    label: "AI/ML & Data Science",
    items: [
      "GenAI & LLM-RAG",
      "Agentic workflows",
      "Knowledge graphs",
      "Predictive modelling",
      "Causal inference",
      "NLP",
    ],
  },
  {
    label: "Drug Development & Regulatory",
    items: [
      "CTD dossier authoring & gap assessment",
      "FDA / EMA / ICH standards",
      "Clinical-trial optimisation",
      "Digital twins",
      "MOA & target validation",
      "Omics & real-world data",
    ],
  },
];

export const resumeToolset: string[] = [
  "Python",
  "R",
  "TypeScript",
  "React",
  "Next.js",
  "FastAPI",
  "LLMs & RAG",
  "Agentic AI",
  "NLP",
  "LangChain / LangGraph",
  "PyTorch",
  "spaCy",
  "Neo4j",
  "PostgreSQL",
  "MongoDB",
  "RabbitMQ",
  "AWS",
  "Docker",
  "Kubernetes",
  "Terraform",
  "Git",
  "CI/CD",
];

// ── Curated selected work ───────────────────────────────────────────────────
// The /work page shows everything at full length. The résumé shows the handful
// of systems that best evidence executive scope and business impact, in a
// deliberate order and at résumé length. Entries are pulled by name from the
// canonical content files so name, stage, and impact never drift from the rest
// of the site; only the description may be tightened for the one-page format.
const pick = (
  list: readonly { name: string; stage?: string; impact?: string; description: string }[],
  name: string,
  description?: string,
): Platform => {
  const found = list.find((item) => item.name === name);
  if (!found) throw new Error(`Résumé selected work: unknown entry "${name}"`);
  return { ...found, description: description ?? found.description } as Platform;
};

export const resumeSelectedWork: Platform[] = [
  pick(
    platforms,
    "AlphaMeld® Operating System",
    "End-to-end AI platform behind the AlphaMeld knowledge graph: a daily literature pipeline (evidence-level classification, transformer NER, entity linking and relation extraction on RabbitMQ workers) feeding a sentence-level evidence graph and a weekly-scored 492K-entity, ~26M-relationship graph on DozerDB (Neo4j), served through a read-only API and a 16-tool MCP server to Discovery Navigator, AI agents and the platform modules.",
  ),
  pick(
    products,
    "QuriousRI",
    "Secure regulatory-intelligence platform for pharma and biotech regulatory teams, built from concept as CTO: a Regulatory Explorer and AI assistant over agency guidance, product-register and patent databases, a Report Builder and a weekly brief, plus a filing chain for generic drugs — RLD Finder, section-by-section Gap Assessment and CMC Dossier Authoring with live co-editing and eCTD export, evaluated against expert gold standards for 2.3.S, 3.2.P.1 and 3.2.P.3.3.",
  ),
  pick(platforms, "AlphaCompass Portfolio Intelligence"),
  pick(
    platforms,
    "SequenceFlow® ResearchNexus & Clinical Navigator",
    "Angular and PostgREST platform over a multi-schema PostgreSQL warehouse fed by Python pipelines (ClinicalTrials.gov, drug ontologies, HTA, pricing), with FastAPI services for trial-outcome prediction, phase-transition prediction and patient digital twins.",
  ),
  pick(
    platforms,
    "Discovery Navigator",
    "Drug-discovery platform on the AlphaMeld knowledge graph with six workflows — target and indication discovery, safety assessment, hypothesis de-risking, drug repurposing and biomarker identification — each validating graph relationships at sentence level and ending in cited, exportable results, plus a Co-Pilot, a 13-step agentic Trial Designer, a Network Explorer and verified custom reports. Multi-tenant with SSO, MFA and audit logging.",
  ),
  pick(
    platforms,
    "Digital Twins for Systemic Sclerosis (EUSTAR)",
    "Digital-twin framework over a 23,000+ patient, 200+ center systemic sclerosis registry. Forecasters (logistic regression, gradient boosting, PyTorch GRU-D) and a baseline prognostic score drive power planning and trial emulation — an ML-generated digital control arm that lifts trial power and cuts sample size, aligned with FDA digital-twin guidance and EMA/ICH M15 MIDD. Delivered as an invite-only web application; results provisional pending clinical sign-off.",
  ),
  pick(platforms, "ChatAlphaMeld Benchmark Suite"),
];

// Both entries in `patents` are published applications, not granted patents, so
// the résumé heading says so. The note records who cites them.
export const resumePatentsHeading = "Patent Applications (co-inventor)";
export const resumePatentsNote =
  "Both cited in granted US patent 11,564,986 (talabostat with checkpoint inhibitors, OnkosXcel Therapeutics)";

// The PDF leaves out the oldest talk so that it ends on page 4. The /resume and
// /speaking pages still list it.
export const resumePdfTalks = talks.filter(
  (t) => t.event !== "AI for Pharma & Biotech",
);

// Re-export the raw content the page and PDF render directly, so they import
// everything résumé-related from one module.
export { experience, education, publicationGroups, patents, platforms, talks };
export type { Role };
