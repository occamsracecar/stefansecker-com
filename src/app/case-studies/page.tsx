import { listContentSummaries } from "@/lib/content";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Case studies",
  description:
    "Case studies from stefansecker.com: viral loops, programmatic SEO, and growth model redesign.",
};

const studyCardClass =
  "flex flex-col rounded-xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm transition hover:border-accent/25 hover:bg-white/[0.06]";

/**
 * Case study index driven by Markdown files in `content/case-studies/`.
 */
export default function CaseStudiesIndexPage() {
  const studies = listContentSummaries("case-studies");

  return (
    <div className="mx-auto max-w-5xl px-6 py-24 lg:px-8">
      <header className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-faint">Work</p>
        <h1 className="mt-4 text-[clamp(2rem,4vw+1rem,2.75rem)] font-bold tracking-[-0.035em] text-fg">
          Case studies
        </h1>
        <p className="mt-5 text-base leading-relaxed text-muted">
          Each page is generated from Markdown + HTML under{" "}
          <code className="rounded-md border border-white/10 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[0.8125rem] text-fg">
            content/case-studies/
          </code>
          .
        </p>
      </header>

      <div className="mt-16 grid gap-8 md:grid-cols-2">
        {studies.map((study) => (
          <article className={studyCardClass} key={study.slug}>
            {study.publishedOn ? (
              <p className="text-xs font-medium text-faint">{study.publishedOn}</p>
            ) : null}
            <h2 className="mt-2 text-left text-xl font-semibold tracking-tight text-fg">
              <Link className="transition hover:text-accent" href={`/case-studies/${study.slug}`}>
                {study.title}
              </Link>
            </h2>
            <p className="mt-4 flex-1 text-left text-sm leading-relaxed text-muted">
              {study.description}
            </p>
            <Link
              className="mt-6 inline-flex items-center text-sm font-semibold text-accent transition hover:text-accent-hover"
              href={`/case-studies/${study.slug}`}
            >
              Open case study →
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
