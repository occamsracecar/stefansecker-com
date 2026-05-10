import fs from "node:fs/promises";
import path from "node:path";

import matter from "gray-matter";

/** Frontmatter fields shared by blog posts and case studies. */
export type ContentMeta = {
  /** URL slug derived from the markdown filename. */
  slug: string;
  /** Display title for listings and the `<title>` tag. */
  title: string;
  /** Short summary for SEO cards and index pages. */
  description: string;
  /** ISO date string used for sorting and display. */
  date: string;
};

export type ContentDocument = {
  meta: ContentMeta;
  /** Markdown body without frontmatter. */
  body: string;
};

const CONTENT_ROOT = path.join(process.cwd(), "content");

/**
 * Lists markdown `.md` files in `content/<subdir>` and parses frontmatter + body for each.
 *
 * @param subdir - Folder under `content/`, e.g. `blog` or `case-studies`.
 * @returns Parsed documents sorted by `date` descending (newest first).
 */
export async function listMarkdownCollection(
  subdir: string,
): Promise<ContentDocument[]> {
  const dir = path.join(CONTENT_ROOT, subdir);
  const entries = await fs.readdir(dir);
  const files = entries.filter((f) => f.endsWith(".md"));
  const docs: ContentDocument[] = [];

  for (const file of files) {
    const slug = file.replace(/\.md$/, "");
    const raw = await fs.readFile(path.join(dir, file), "utf8");
    const { data, content } = matter(raw);
    docs.push({
      meta: {
        slug,
        title: String(data.title ?? slug),
        description: String(data.description ?? ""),
        date: String(data.date ?? ""),
      },
      body: content.trim(),
    });
  }

  return docs.sort((a, b) => (a.meta.date < b.meta.date ? 1 : -1));
}

/**
 * Loads a single markdown file by slug or returns `null` if missing.
 *
 * @param subdir - Folder under `content/`.
 * @param slug - Filename without `.md`.
 */
export async function getMarkdownDocument(
  subdir: string,
  slug: string,
): Promise<ContentDocument | null> {
  const filePath = path.join(CONTENT_ROOT, subdir, `${slug}.md`);
  try {
    const raw = await fs.readFile(filePath, "utf8");
    const { data, content } = matter(raw);
    return {
      meta: {
        slug,
        title: String(data.title ?? slug),
        description: String(data.description ?? ""),
        date: String(data.date ?? ""),
      },
      body: content.trim(),
    };
  } catch {
    return null;
  }
}
