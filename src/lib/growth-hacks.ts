/**
 * Growth hack cards for `/growth-hacks`.
 * The legacy Squarespace page presented a card collection; these entries route readers to related articles on this site.
 */

export type GrowthHackCard = {
  /** Card heading shown on the collection page. */
  title: string;
  /** Short teaser below the title. */
  description: string;
  /** Internal link to a deeper resource (blog post or case study). */
  href: string;
};

/** Curated cards pointing at migrated long-form content. */
export const GROWTH_HACK_CARDS: GrowthHackCard[] = [
  {
    title: "Engineer virality without a viral product",
    description:
      "Collaborative, incentivized, and incidental loops — plus STEPPS — applied to B2B SaaS.",
    href: "/blog/how-to-build-a-viral-growth-loop-in-a-non-viral-b2b-saas",
  },
  {
    title: "Scale paid search without fooling yourself",
    description:
      "Nine lessons from scaling paid acquisition — segments, leading metrics, and channel ceilings.",
    href: "/blog/9-lessons-from-growing-paid-search-for-saas-by-10x-in-3-years",
  },
  {
    title: "Ship certificates people actually share",
    description:
      "Triggers, social currency, and public residue on LinkedIn for Amazon advertisers.",
    href: "/case-studies/implementing-a-viral-growth-loop",
  },
  {
    title: "Programmatic SEO that converts",
    description:
      "Templates, AI-assisted copy with expert review, and intent-specific landing pages.",
    href: "/case-studies/programmatic-seo-b2b-saas",
  },
  {
    title: "Break plateaus with Four Fits thinking",
    description:
      "Rebuild market, product, model, and channel when funnel expansion stops working.",
    href: "/case-studies/breaking-through-a-growth-plateau-saas",
  },
  {
    title: "Evaluate LLM visibility tools critically",
    description:
      "What ‘strategic insights’ tools show vs what they prove — SEMrush AI toolkit review.",
    href: "/blog/semrush-ai-toolkit-review",
  },
];
