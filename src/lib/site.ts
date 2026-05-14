/**
 * Shared marketing copy, URLs, and navigation configuration for the site.
 * Long-form articles and case studies live under `content/` — see `src/lib/content.ts`.
 */

export const SITE_URL = "https://stefansecker.com";

export const SITE_NAME = "Stefan Secker";

export const SITE_TAGLINE = "Growth for SaaS";

export const SITE_DESCRIPTION =
  "I'm Stefan and I help SaaS companies get traction. Growth marketing and strategy for user-centric B2B SaaS.";

/** Primary header links shown next to the Resources menu. */
export const PRIMARY_NAV = [
  { href: "/case-studies", label: "Case studies" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

/** Items nested under the Resources dropdown in the navbar. */
export const RESOURCE_NAV = [
  { href: "/blog", label: "Blog" },
  { href: "/growth-hacks", label: "Growth hacks" },
] as const;

/** Footer column: main site destinations (mirrors common Squarespace-style IA). */
export const FOOTER_EXPLORE = [
  { href: "/", label: "Home" },
  { href: "/case-studies", label: "Case studies" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

/** Footer column: resource hubs. */
export const FOOTER_RESOURCES = [
  { href: "/blog", label: "Blog" },
  { href: "/growth-hacks", label: "Growth hacks" },
] as const;
