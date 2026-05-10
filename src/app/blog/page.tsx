import Link from "next/link";

import { formatIsoDate } from "@/lib/date";
import { listMarkdownCollection } from "@/lib/content";
import { SITE_BRAND } from "@/lib/site";
import type { Metadata } from "next";

/**
 * SEO metadata for the blog index route.
 */
export const metadata: Metadata = {
  title: "Blog",
  description: `Articles on SaaS growth, paid search, virality, and tooling — ${SITE_BRAND}.`,
  alternates: { canonical: "/blog" },
};

/**
 * Blog listing page showing every markdown article sorted newest-first.
 */
export default async function BlogIndexPage() {
  const posts = await listMarkdownCollection("blog");

  return (
    <main id="main-content" className="flex-1">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <h1 className="font-serif text-4xl font-medium tracking-tight text-[var(--foreground)] sm:text-5xl">
          Blog
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[color-mix(in_oklab,var(--foreground)_72%,transparent)]">
          SaaS growth strategy notes — paid acquisition, viral loops, and honest tooling reviews.
        </p>
        <ul className="mt-12 space-y-6">
          {posts.map((post) => (
            <li key={post.meta.slug}>
              <article className="rounded-2xl border border-[color-mix(in_oklab,var(--foreground)_14%,transparent)] bg-[color-mix(in_oklab,var(--foreground)_4%,transparent)] p-6 transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-md sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color-mix(in_oklab,var(--foreground)_52%,transparent)]">
                  {formatIsoDate(post.meta.date)}
                </p>
                <h2 className="mt-3 font-serif text-2xl font-medium tracking-tight text-[var(--foreground)]">
                  <Link href={`/blog/${post.meta.slug}`} className="hover:underline">
                    {post.meta.title}
                  </Link>
                </h2>
                {post.meta.description ? (
                  <p className="mt-3 text-[color-mix(in_oklab,var(--foreground)_74%,transparent)]">
                    {post.meta.description}
                  </p>
                ) : null}
                <div className="mt-5">
                  <Link
                    href={`/blog/${post.meta.slug}`}
                    className="text-sm font-semibold text-[var(--accent)] underline decoration-[color-mix(in_oklab,var(--accent)_45%,transparent)] underline-offset-4 hover:decoration-[var(--accent)]"
                  >
                    Read article →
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
