import { ExpandableDiagramImage } from "@/components/ExpandableDiagramImage";
import { clonedSiteImageUrl } from "@/lib/clonedSiteImage";
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About",
  description:
    "I'm Stefan and I help SaaS companies get traction — growth plateaus, strategy, and execution.",
};

const PORTRAIT = {
  src: clonedSiteImageUrl("stefan.secker.jpg"),
  alt: "Stefan Secker",
  width: 2102,
  height: 2944,
} as const;

const CONSULTING_DIAGRAM_ONE = {
  src: clonedSiteImageUrl(
    "Images+for+secker+growth+consulting+about+us+page+%281%29.jpg",
  ),
  alt: "Growth consulting — mission through results",
  width: 960,
  height: 540,
} as const;

const CONSULTING_DIAGRAM_TWO = {
  src: clonedSiteImageUrl("Images+for+secker+growth+consulting+about+us+page.jpg"),
  alt: "Growth consulting — strategy and execution",
  width: 960,
  height: 540,
} as const;

const diagramThumbClass =
  "w-full rounded-xl border border-white/10 bg-white/[0.04] object-cover";

/**
 * About page: copy and images from `cloned_site/content/about.html`.
 */
export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24 lg:px-8">
      <h1 className="text-[clamp(2rem,4vw+1rem,2.75rem)] font-bold tracking-[-0.035em] text-fg">
        About
      </h1>

      <div className="mt-12 flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-14">
        <div className="min-w-0 flex-1 space-y-6 text-left text-base leading-relaxed text-muted lg:max-w-2xl">
          <p>I’m Stefan and I help SaaS companies get traction.</p>
          <p>
            If your ARR growth has been slowing down, you might have reached a
            growth plateau.
          </p>
          <p>
            Most companies will stagnate and eventually decline, getting stuck in the
            “valley of death”: Only 4% of companies ever make it past $1M ARR and a
            mere 0.4% cross the $10M ARR mark.
          </p>
          <p>
            Failure to break through a plateau is often the result of sticking to a
            strategy that isn’t working for the next growth stage.
          </p>
          <p>
            I can guide you through the process and support your transformation to
            overcome the plateau and reach the next level.
          </p>
          <p>
            With a 10 year successful track record of growth marketing and strategy,
            I can dramatically increase your odds of success. Having done all
            operational tasks myself before, I can shift between high level strategy
            and implementation as needed.
          </p>
          <p>
            My background as a behavioral scientist (M. Sc. Social Psychology) is
            best suited for user-centric SaaS with long user journeys that require
            habit formation and continuous, systematic improvement through
            experimentation.
          </p>
        </div>

        <div className="flex shrink-0 justify-center lg:justify-end lg:pt-1">
          <Image
            alt={PORTRAIT.alt}
            className="h-44 w-32 rounded-xl object-cover ring-1 ring-white/10 sm:h-48 sm:w-36 lg:h-52 lg:w-44"
            height={PORTRAIT.height}
            priority
            sizes="176px"
            src={PORTRAIT.src}
            width={PORTRAIT.width}
          />
        </div>
      </div>

      <section className="mx-auto mt-24 grid max-w-5xl gap-14 lg:grid-cols-2 lg:gap-12">
        <div>
          <h2 className="text-left text-xl font-semibold tracking-tight text-fg">
            10 year track record of successful growth projects
          </h2>
          <div className="mt-6">
            <ExpandableDiagramImage
              alt={CONSULTING_DIAGRAM_ONE.alt}
              height={CONSULTING_DIAGRAM_ONE.height}
              src={CONSULTING_DIAGRAM_ONE.src}
              thumbClassName={diagramThumbClass}
              width={CONSULTING_DIAGRAM_ONE.width}
            />
          </div>
        </div>
        <div>
          <h2 className="text-left text-xl font-semibold tracking-tight text-fg">
            Shifting between strategy and execution as needed
          </h2>
          <div className="mt-6">
            <ExpandableDiagramImage
              alt={CONSULTING_DIAGRAM_TWO.alt}
              height={CONSULTING_DIAGRAM_TWO.height}
              src={CONSULTING_DIAGRAM_TWO.src}
              thumbClassName={diagramThumbClass}
              width={CONSULTING_DIAGRAM_TWO.width}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
