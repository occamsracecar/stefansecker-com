import { listContentSummaries } from "@/lib/content";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog",
  description: "Articles on growth, paid search, viral loops, and tooling.",
};

const postCardClass =
  "group flex flex-col rounded-xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm transition hover:border-accent/25 hover:bg-white/[0.06]";

/**
 * Blog index driven by Markdown files in `content/blog/`.
 */
export default function BlogIndexPage() {
  const posts = listContentSummaries("blog");

  return (
    <div className="mx-auto max-w-5xl px-6 py-24 lg:px-8">
      <header className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-faint">Resources</p>
        <h1 className="mt-4 text-[clamp(2rem,4vw+1rem,2.75rem)] font-bold tracking-[-0.035em] text-fg">
          Blog
        </h1>
      </header>

      <div className="mt-16 grid gap-8 md:grid-cols-2">
        {posts.map((post) => (
          <article className={postCardClass} key={post.slug}>
            {post.publishedOn ? (
              <p className="text-xs font-medium text-faint">{post.publishedOn}</p>
            ) : null}
            <h2 className="mt-2 text-left text-xl font-semibold tracking-tight text-fg">
              <Link
                className="transition group-hover:text-accent"
                href={`/blog/${post.slug}`}
              >
                {post.title}
              </Link>
            </h2>
            <p className="mt-3 flex-1 text-left text-sm leading-relaxed text-muted">
              {post.description}
            </p>
            <Link
              className="mt-6 inline-flex items-center text-sm font-semibold text-accent transition hover:text-accent-hover"
              href={`/blog/${post.slug}`}
            >
              Read more →
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
