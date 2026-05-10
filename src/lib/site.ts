/**
 * Central configuration for navigation, contact, branding, and canonical URLs for stefansecker.com.
 */

/** Canonical origin used for metadata and absolute URLs (apex; production redirects `www` → apex or vice versa via DNS/host). */
export const SITE_URL = "https://stefansecker.com";

/** Given name for shorter references (footer microcopy, structured data helpers). */
export const SITE_NAME = "Stefan Secker";

/** Full brand line used in `<title>` defaults and the header lockup. */
export const SITE_BRAND = "Stefan Secker – Growth for SaaS";

/** Primary SEO description mapped from the previous Squarespace homepage positioning. */
export const SITE_DESCRIPTION =
  "Growth advisory for SaaS — channel fit sprints, GEO / LLM visibility, and strategic experiments that compound.";

/** Logo served from the legacy Squarespace CDN until replaced with a local asset. */
export const SITE_LOGO_SRC =
  "https://images.squarespace-cdn.com/content/v1/680a8a8617c7857227ca1548/4f186b1f-e203-49b1-9b87-410cec837398/Growth+Stack+%284%29.png?format=300w";

/** Primary contact email for mailto links and the contact form hand-off. */
export const CONTACT_EMAIL = "hello@stefansecker.com";

/** Header navigation entries mapping to App Router routes. */
export const NAV_LINKS = [
  { label: "Blog", href: "/blog" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Growth Hacks", href: "/growth-hacks" },
  { label: "Contact", href: "/contact" },
] as const;
