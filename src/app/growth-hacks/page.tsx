import { GrowthHackFlipCard } from "@/components/GrowthHackFlipCard";
import {
  GROWTH_HACK_DECK_BACK_SRC,
  listGrowthHackCards,
} from "@/lib/growth-hacks";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Growth hacks",
  description:
    "Growth Hack Collection — flip cards with examples from stefansecker.com.",
};

/**
 * Growth hacks hub: interactive flip cards matching the scraped deck content.
 */
export default function GrowthHacksPage() {
  const cards = listGrowthHackCards();

  return (
    <div className="mx-auto max-w-5xl px-6 py-24 lg:px-8">
      <header className="max-w-2xl text-left">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-faint">Resources</p>
        <h1 className="mt-4 text-[clamp(2rem,4vw+1rem,2.75rem)] font-bold tracking-[-0.035em] text-fg">
          Growth Hack Collection
        </h1>
        <p className="mt-5 text-base leading-relaxed text-muted">
          Cards start with the deck back up; tap or press{" "}
          <kbd className="rounded-md border border-white/10 bg-white/[0.06] px-1.5 py-0.5 font-mono text-xs font-medium text-fg">
            Enter
          </kbd>{" "}
          /{" "}
          <kbd className="rounded-md border border-white/10 bg-white/[0.06] px-1.5 py-0.5 font-mono text-xs font-medium text-fg">
            Space
          </kbd>{" "}
          to flip and reveal the case art. Flip again to return to the deck back. Also on{" "}
          <a
            className="font-semibold text-accent underline underline-offset-2 transition hover:text-accent-hover"
            href="https://www.stefansecker.com/growth-hacks"
            rel="noreferrer"
            target="_blank"
          >
            stefansecker.com/growth-hacks
          </a>
          .
        </p>
      </header>

      <ul className="mt-16 grid list-none gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <li key={card.title}>
            <GrowthHackFlipCard
              backSrc={GROWTH_HACK_DECK_BACK_SRC}
              frontSrc={card.frontSrc}
              title={card.title}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
