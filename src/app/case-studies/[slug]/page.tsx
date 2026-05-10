import Link from "next/link";
import { notFound } from "next/navigation";

import { MarkdownBody } from "@/components/MarkdownBody";
import { formatIsoDate } from "@/lib/date";
import { getMarkdownDocument, listMarkdownCollection } from "@/lib/content";
import { SITE_BRAND, SITE_URL } from "@/lib/site";
import type { Metadata } from "next";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

/**
 * Static generation input derived from markdown filenames in `content/case-studies`.
 */
export async function generateStaticParams() {
  const docs = await listMarkdownCollection("case-studies");
  return docs.map((doc) => ({ slug: doc.meta.slug }));
}

/**
 * SEO metadata for individual case study detail routes.
 */
export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const doc = await getMarkdownDocument("case-studies", slug);
  if (!doc) return {};

  const canonical = `${SITE_URL}/case-studies/${slug}`;

  return {
    title: doc.meta.title,
    description: doc.meta.description,
    alternates: { canonical },
    openGraph: {
      title: doc.meta.title,
      description: doc.meta.description,
      url: canonical,
      type: "article",
      publishedTime: doc.meta.date,
    },
    twitter: {
      title: doc.meta.title,
      description: doc.meta.description,
    },
  };
}

/**
 * Renders a single case study article from markdown content.
 */
export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const doc = await getMarkdownDocument("case-studies", slug);
  if (!doc) notFound();

  return (
    <main id="main-content" className="flex-1">
      <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color-mix(in_oklab,var(--foreground)_52%,transparent)]">
          <Link href="/case-studies" className="hover:text-[var(--foreground)]">
            Case Studies
          </Link>{" "}
          · {formatIsoDate(doc.meta.date)}
        </p>
        <h1 className="mt-4 font-serif text-4xl font-medium tracking-tight text-[var(--foreground)] sm:text-[2.25rem] sm:leading-[1.15]">
          {doc.meta.title}
        </h1>
        {doc.meta.description ? (
          <p className="mt-5 text-lg leading-relaxed text-[color-mix(in_oklab,var(--foreground)_72%,transparent)]">
            {doc.meta.description}
          </p>
        ) : null}

        <div className="mt-10">
          <MarkdownBody markdown={doc.body} />
        </div>

        <div className="mt-14 border-t border-[color-mix(in_oklab,var(--foreground)_12%,transparent)] pt-10">
          <p className="text-sm text-[color-mix(in_oklab,var(--foreground)_62%,transparent)]">
            Want help applying this to your team?{" "}
            <Link className="font-semibold text-[var(--accent)] underline" href="/contact">
              Contact {SITE_BRAND}
            </Link>
            .
          </p>
        </div>
      </article>
    </main>
  );
}
