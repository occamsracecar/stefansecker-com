import type { MetadataRoute } from "next";

import { listMarkdownCollection } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

/**
 * Generates a `sitemap.xml` entry list covering static routes and markdown-backed articles.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [blog, caseStudies] = await Promise.all([
    listMarkdownCollection("blog"),
    listMarkdownCollection("case-studies"),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/blog",
    "/case-studies",
    "/growth-hacks",
    "/contact",
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));

  const blogRoutes: MetadataRoute.Sitemap = blog.map((doc) => ({
    url: `${SITE_URL}/blog/${doc.meta.slug}`,
    lastModified: new Date(doc.meta.date),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const caseRoutes: MetadataRoute.Sitemap = caseStudies.map((doc) => ({
    url: `${SITE_URL}/case-studies/${doc.meta.slug}`,
    lastModified: new Date(doc.meta.date),
    changeFrequency: "monthly",
    priority: 0.65,
  }));

  return [...staticRoutes, ...blogRoutes, ...caseRoutes];
}
