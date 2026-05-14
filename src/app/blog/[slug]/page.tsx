import { LegacyHtmlBody } from "@/components/LegacyHtmlBody";
import { getContentDocument, getContentSlugs } from "@/lib/content";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

/**
 * Declares the static params for all Markdown blog routes.
 */
export function generateStaticParams() {
  return getContentSlugs("blog").map((slug) => ({ slug }));
}

/**
 * Builds page-level metadata for an individual blog article.
 */
export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getContentDocument("blog", slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
  };
}

/**
 * Renders a blog article from `content/blog/<slug>.md` (YAML + HTML body).
 * Inline figures use `TiltImage` via `LegacyHtmlBody` `tiltImages`.
 */
export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getContentDocument("blog", slug);
  if (!post) notFound();

  return (
    <div className="mx-auto max-w-3xl px-6 py-20 lg:px-8">
      <Link
        className="text-sm font-semibold text-faint transition hover:text-accent"
        href="/blog"
      >
        ← Back to blog
      </Link>
      <header className="mt-10 text-left">
        {post.publishedOn ? (
          <p className="text-xs font-medium text-faint">{post.publishedOn}</p>
        ) : null}
        <h1 className="mt-2 text-[clamp(1.75rem,3vw+1rem,2.5rem)] font-bold tracking-[-0.035em] text-fg sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{post.description}</p>
      </header>
      <LegacyHtmlBody html={post.html} tiltImages />
    </div>
  );
}
