import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const CONTENT_ROOT = path.join(process.cwd(), "content");

export type ContentCollection = "blog" | "case-studies";

export type ContentFrontmatter = {
  slug: string;
  title: string;
  description: string;
  collection: ContentCollection;
  publishedOn?: string;
};

export type ContentDocument = ContentFrontmatter & {
  /** HTML migrated from Squarespace (tables, inline styles, figures). */
  html: string;
};

/**
 * Returns every Markdown slug for a collection directory.
 */
export function getContentSlugs(collection: ContentCollection): string[] {
  const dir = path.join(CONTENT_ROOT, collection);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""));
}

/**
 * Loads a single Markdown document with YAML frontmatter and HTML body.
 */
export function getContentDocument(
  collection: ContentCollection,
  slug: string,
): ContentDocument | null {
  const filePath = path.join(CONTENT_ROOT, collection, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const fm = data as Partial<ContentFrontmatter>;
  if (!fm.slug || !fm.title || !fm.description || !fm.collection) return null;
  return {
    slug: fm.slug,
    title: fm.title,
    description: fm.description,
    collection: fm.collection,
    publishedOn: fm.publishedOn,
    html: content.trim(),
  };
}

/**
 * Lists all documents in a collection sorted by filename (slug) for stable ordering.
 */
export function listContentDocuments(
  collection: ContentCollection,
): ContentDocument[] {
  return getContentSlugs(collection)
    .sort()
    .map((slug) => getContentDocument(collection, slug))
    .filter((doc): doc is ContentDocument => doc !== null);
}

/**
 * Lists frontmatter only (no HTML body) for index cards and navigation previews.
 */
export function listContentSummaries(
  collection: ContentCollection,
): ContentFrontmatter[] {
  return listContentDocuments(collection).map(
    ({ slug, title, description, collection: c, publishedOn }) => ({
      slug,
      title,
      description,
      collection: c,
      publishedOn,
    }),
  );
}
