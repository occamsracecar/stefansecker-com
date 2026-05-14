import { LegacyHtmlBody } from "@/components/LegacyHtmlBody";
import { getContentDocument, getContentSlugs } from "@/lib/content";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

/**
 * Declares the static params for all Markdown case study routes.
 */
export function generateStaticParams() {
  return getContentSlugs("case-studies").map((slug) => ({ slug }));
}

/**
 * Builds page-level metadata for an individual case study.
 */
export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getContentDocument("case-studies", slug);
  if (!study) return {};
  return {
    title: study.title,
    description: study.description,
  };
}

/**
 * Renders a case study from `content/case-studies/<slug>.md` (YAML + HTML body).
 */
export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const study = getContentDocument("case-studies", slug);
  if (!study) notFound();

  return (
    <div className="mx-auto max-w-3xl px-6 py-20 lg:px-8">
      <Link
        className="text-sm font-semibold text-faint transition hover:text-accent"
        href="/case-studies"
      >
        ← Case studies
      </Link>
      <header className="mt-10 text-left">
        {study.publishedOn ? (
          <p className="text-xs font-medium text-faint">{study.publishedOn}</p>
        ) : null}
        <h1 className="mt-2 text-[clamp(1.75rem,3vw+1rem,2.5rem)] font-bold tracking-[-0.035em] text-fg sm:text-4xl">
          {study.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{study.description}</p>
      </header>
      <LegacyHtmlBody html={study.html} tiltImages />
    </div>
  );
}
