import Link from "next/link";

import { formatIsoDate } from "@/lib/date";
import { listMarkdownCollection } from "@/lib/content";
import { SITE_BRAND } from "@/lib/site";
import type { Metadata } from "next";

/**
 * SEO metadata for the case study index route.
 */
export const metadata: Metadata = {
  title: "Case Studies",
  description: `SaaS growth projects and write-ups — ${SITE_BRAND}.`,
  alternates: { canonical: "/case-studies" },
};

/**
 * Case study listing page backed by markdown files in `content/case-studies`.
 */
export default async function CaseStudiesIndexPage() {
  const studies = await listMarkdownCollection("case-studies");

  return (
    <main id="main-content" className="flex-1">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <h1 className="font-serif text-4xl font-medium tracking-tight text-[var(--foreground)] sm:text-5xl">
          Case Studies
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[color-mix(in_oklab,var(--foreground)_72%,transparent)]">
          SaaS growth projects — viral loops, programmatic SEO, and redesigning the growth model when channels plateau.
        </p>
        <ul className="mt-12 grid gap-6 lg:grid-cols-3">
          {studies.map((study) => (
            <li key={study.meta.slug}>
              <article className="flex h-full flex-col rounded-2xl border border-[color-mix(in_oklab,var(--foreground)_14%,transparent)] bg-[color-mix(in_oklab,var(--foreground)_4%,transparent)] p-6 transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-md sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color-mix(in_oklab,var(--foreground)_52%,transparent)]">
                  {formatIsoDate(study.meta.date)}
                </p>
                <h2 className="mt-3 font-serif text-xl font-medium tracking-tight text-[var(--foreground)]">
                  <Link href={`/case-studies/${study.meta.slug}`} className="hover:underline">
                    {study.meta.title}
                  </Link>
                </h2>
                {study.meta.description ? (
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[color-mix(in_oklab,var(--foreground)_74%,transparent)]">
                    {study.meta.description}
                  </p>
                ) : null}
                <div className="mt-6">
                  <Link
                    href={`/case-studies/${study.meta.slug}`}
                    className="text-sm font-semibold text-[var(--accent)] underline decoration-[color-mix(in_oklab,var(--accent)_45%,transparent)] underline-offset-4 hover:decoration-[var(--accent)]"
                  >
                    Read case study →
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
