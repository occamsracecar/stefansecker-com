import Link from "next/link";

import { GROWTH_HACK_CARDS } from "@/lib/growth-hacks";
import { SITE_BRAND } from "@/lib/site";
import type { Metadata } from "next";

/**
 * SEO metadata for the Growth Hacks collection route.
 */
export const metadata: Metadata = {
  title: "Growth Hacks",
  description: `A curated set of growth experiments and mental models — ${SITE_BRAND}.`,
  alternates: { canonical: "/growth-hacks" },
};

/**
 * Growth hacks collection page mapping cards to deep links inside the migrated content library.
 */
export default function GrowthHacksPage() {
  return (
    <main id="main-content" className="flex-1">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <h1 className="font-serif text-4xl font-medium tracking-tight text-[var(--foreground)] sm:text-5xl">
          Growth Hack Collection
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[color-mix(in_oklab,var(--foreground)_72%,transparent)]">
          Shortcuts to the longer articles and case studies — organized as cards like the legacy Squarespace collection,
          but routed to first-party pages on this Next.js build.
        </p>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {GROWTH_HACK_CARDS.map((card) => (
            <li key={card.href}>
              <Link
                href={card.href}
                className="group flex h-full flex-col rounded-2xl border border-[color-mix(in_oklab,var(--foreground)_14%,transparent)] bg-[color-mix(in_oklab,var(--foreground)_4%,transparent)] p-6 transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-md sm:p-7"
              >
                <h2 className="font-serif text-lg font-medium tracking-tight text-[var(--foreground)] group-hover:underline">
                  {card.title}
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[color-mix(in_oklab,var(--foreground)_74%,transparent)]">
                  {card.description}
                </p>
                <span className="mt-5 text-sm font-semibold text-[var(--accent)]">Open →</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
