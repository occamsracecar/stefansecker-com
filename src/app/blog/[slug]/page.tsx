import Link from "next/link";
import { notFound } from "next/navigation";

import { MarkdownBody } from "@/components/MarkdownBody";
import { formatIsoDate } from "@/lib/date";
import { getMarkdownDocument, listMarkdownCollection } from "@/lib/content";
import { SITE_BRAND, SITE_URL } from "@/lib/site";
import type { Metadata } from "next";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

/**
 * Builds static params for every markdown file in `content/blog`.
 */
export async function generateStaticParams() {
  const docs = await listMarkdownCollection("blog");
  return docs.map((doc) => ({ slug: doc.meta.slug }));
}

/**
 * Generates per-post metadata for SEO and social sharing (canonical URL points at `/blog/<slug>`).
 */
export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const doc = await getMarkdownDocument("blog", slug);
  if (!doc) return {};

  const canonical = `${SITE_URL}/blog/${slug}`;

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
 * Renders a single blog article from markdown content.
 */
export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const doc = await getMarkdownDocument("blog", slug);
  if (!doc) notFound();

  return (
    <main id="main-content" className="flex-1">
      <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color-mix(in_oklab,var(--foreground)_52%,transparent)]">
          <Link href="/blog" className="hover:text-[var(--foreground)]">
            Blog
          </Link>{" "}
          · {formatIsoDate(doc.meta.date)}
        </p>
        <h1 className="mt-4 font-serif text-4xl font-medium tracking-tight text-[var(--foreground)] sm:text-[2.6rem] sm:leading-[1.12]">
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
            More from {SITE_BRAND}: explore{" "}
            <Link className="font-semibold text-[var(--accent)] underline" href="/case-studies">
              case studies
            </Link>{" "}
            or{" "}
            <Link className="font-semibold text-[var(--accent)] underline" href="/contact">
              get in touch
            </Link>
            .
          </p>
        </div>
      </article>
    </main>
  );
}
