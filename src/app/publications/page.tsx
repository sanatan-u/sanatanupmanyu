import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { publicationGroups, patents } from "@/content/publications";

export const metadata: Metadata = {
  title: "Publications & Patent Applications",
  description:
    "A journal paper, conference abstracts and patent applications in AI for drug discovery, immuno-oncology and molecular biology.",
  alternates: { canonical: "/publications" },
  openGraph: {
    title: "Publications & Patent Applications — Sanatan Upmanyu",
    description:
      "1 journal paper, 3 conference abstracts, 1 poster and 2 US patent applications in AI-driven drug discovery, immuno-oncology and molecular biology.",
  },
};

export default function PublicationsPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-6 md:px-12 pt-12 pb-8">
      <h1 className="display text-[clamp(2rem,4.5vw,3.5rem)] mb-6">
        Publications.
      </h1>
      <p className="text-[17px] leading-[1.65] text-ink-2 max-w-[62ch] mb-12">
        A journal paper, conference abstracts and patent applications in AI for
        drug discovery, immuno-oncology and molecular biology.
      </p>
      {publicationGroups.map((g) => (
        <section key={g.kind} className="mt-16 first-of-type:mt-0">
          <h2 className="display text-[clamp(1.5rem,2.5vw,2rem)] mb-6">
            {g.heading}
          </h2>
          <ol className="space-y-6">
            {g.items.map((p, i) => (
              <li
                key={i}
                className="border-t border-rule pt-4 grid md:grid-cols-[60px_1fr] gap-4"
              >
                <div className="text-sm text-ink-3">{p.year}</div>
                <div>
                  <p className="text-[15px] text-ink-2 leading-relaxed">
                    {p.citation}
                  </p>
                  <div className="text-sm text-ink-3 italic mt-1">{p.venue}</div>
                  {(p.url || p.doi || p.pmid) && (
                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                      {p.url && (
                        <a
                          href={p.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-accent hover:text-accent-ink inline-flex items-center gap-1"
                          aria-label={`Open publication: ${p.citation.slice(0, 60)}`}
                        >
                          View <ExternalLink size={12} strokeWidth={1.75} aria-hidden />
                        </a>
                      )}
                      {p.pmid && (
                        <a
                          href={`https://pubmed.ncbi.nlm.nih.gov/${p.pmid}/`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-ink-3 hover:text-accent"
                        >
                          PMID: {p.pmid}
                        </a>
                      )}
                      {p.doi && (
                        <a
                          href={`https://doi.org/${p.doi}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-ink-3 hover:text-accent"
                        >
                          DOI: {p.doi}
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>
      ))}
      <section className="mt-16">
        <h2 className="display text-[clamp(1.5rem,2.5vw,2rem)] mb-6">
          Patent applications
        </h2>
        <ul className="space-y-6">
          {patents.map((p) => (
            <li
              key={p.number}
              className="border-t border-rule pt-4 grid md:grid-cols-[140px_1fr] gap-4"
            >
              <div className="text-sm text-ink-3">{p.number}</div>
              <div>
                <div className="font-medium">{p.title}</div>
                <div className="text-sm text-ink-3 mt-1">{p.office}</div>
                {p.url && (
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-sm text-accent hover:text-accent-ink"
                    aria-label={`Open patent application ${p.number} on Google Patents`}
                  >
                    View on Google Patents{" "}
                    <ExternalLink size={12} strokeWidth={1.75} aria-hidden />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
