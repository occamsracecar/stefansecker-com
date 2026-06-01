import { CompanyLogoMarquee } from "@/components/CompanyLogoMarquee";
import { FadeIn } from "@/components/FadeIn";
import { clonedSiteImageUrl } from "@/lib/clonedSiteImage";
import { TiltImage } from "@/components/ui/TiltImage";
import Link from "next/link";

const PLATEAU_IMAGE = {
  src: clonedSiteImageUrl("Growth+Plateau.png"),
  alt: "Diagram — most SaaS do not survive a growth plateau",
  width: 960,
  height: 540,
} as const;

const STACK_ONE = {
  src: clonedSiteImageUrl("Growth+Stack+%281%29.png"),
  alt: "Growth stack — six fits overview (1)",
  width: 960,
  height: 720,
} as const;

const STACK_TWO = {
  src: clonedSiteImageUrl("Growth+Stack+%282%29.png"),
  alt: "Growth stack — six fits overview (2)",
  width: 960,
  height: 720,
} as const;

const STACK_FIVE = {
  src: clonedSiteImageUrl("Growth+Stack+%285%29.png"),
  alt: "Growth stack — find all six fits to grow to the next stage",
  width: 960,
  height: 720,
} as const;

const marketingImageClass =
  "w-full rounded-xl border border-white/10 bg-white/[0.03] shadow-none";

const heroPrimaryCtaClass =
  "inline-flex items-center justify-center rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-zinc-950 shadow-lg shadow-accent/20 transition hover:bg-accent-hover active:opacity-95";

const heroSecondaryCtaClass =
  "inline-flex items-center justify-center rounded-md border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-accent/45 hover:text-accent";

/**
 * Marketing homepage: AI-native growth hero (contact + LinkedIn CTAs), soft radial glows, plateau/stack figures via TiltImage.
 * Plateau and growth-stack figures use `TiltImage` (tilt, glare, click-to-zoom).
 */
export default function HomePage() {
  return (
    <div className="bg-canvas text-muted">
      <section className="relative flex min-h-[min(78vh,52rem)] flex-col justify-center overflow-hidden border-b border-white/10 pb-20 pt-16 lg:min-h-[min(82vh,56rem)] lg:pb-28 lg:pt-20">
        <div
          aria-hidden
          className="site-hero-nimbus pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(0,212,148,0.16),transparent_55%)]"
        />
        <div
          aria-hidden
          className="site-hero-nimbus pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_20%,var(--glow-center),transparent_62%)]"
        />
        <div
          aria-hidden
          className="site-hero-nimbus pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_40%_at_50%_100%,var(--glow-edge),transparent_55%)]"
          style={{ animationDelay: "-7s" }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.04),transparent_45%)]"
        />
        <div className="relative mx-auto w-full max-w-5xl px-6 text-center lg:px-8">
          <FadeIn>
            <h1 className="mx-auto max-w-4xl text-[clamp(2.25rem,5.5vw+0.5rem,3.75rem)] font-bold leading-[1.08] tracking-[-0.04em] text-fg">
              AI-Native Growth Leadership for SaaS
            </h1>
            <p className="mx-auto mt-8 max-w-2xl text-center text-base leading-relaxed text-muted sm:text-lg">
              I help you outpace competitors by building growth systems, aligning
              marketing, product, sales
            </p>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
              <Link className={heroPrimaryCtaClass} href="/contact">
                Send a message
              </Link>
              <a
                className={heroSecondaryCtaClass}
                href="https://www.linkedin.com/in/stefansecker/"
                rel="noopener noreferrer"
                target="_blank"
              >
                Connect on LinkedIn
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="border-b border-white/10 bg-surface">
        <div className="mx-auto max-w-5xl px-6 pb-12 pt-24 lg:px-8">
          <FadeIn>
            <h2 className="text-center text-[clamp(1.65rem,2.5vw+1rem,2.25rem)] font-bold tracking-[-0.03em] text-fg">
              <span className="text-accent">GEO:</span>{" "}
              <span className="text-white">Increase your visibility in ChatGPT (and other LLMs)</span>
            </h2>
            <div className="mx-auto mt-10 max-w-2xl space-y-4 text-left text-base leading-relaxed text-muted">
              <p>
                Most SaaS startups spend six months aimlessly experimenting with
                channels.
              </p>
              <p>
                Get to traction faster, by methodically defining and validating your
                high potential channels.
              </p>
            </div>
            <div className="mt-10 flex justify-center">
              <Link className={heroSecondaryCtaClass} href="/contact">
                I need strategic growth advice
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="border-y border-neutral-200 bg-white">
        <div className="mx-auto max-w-5xl px-6 pb-1 pt-8 text-center lg:px-8 lg:pt-10">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-zinc-500">
            Companies I have worked with
          </p>
        </div>
        <CompanyLogoMarquee />
      </section>

      <section className="border-b border-white/10 bg-surface">
        <div className="mx-auto max-w-5xl px-6 py-24 text-center lg:px-8">
          <FadeIn>
            <h2 className="mx-auto max-w-3xl text-[clamp(1.5rem,2.2vw+1rem,2.25rem)] font-bold tracking-[-0.03em] text-fg">
              Most saas don’t survive a growth plateau
            </h2>
            <div className="mx-auto mt-12 max-w-3xl">
              <TiltImage
                alt={PLATEAU_IMAGE.alt}
                height={PLATEAU_IMAGE.height}
                imageClassName={marketingImageClass}
                sizes="(max-width: 896px) 100vw, 896px"
                src={PLATEAU_IMAGE.src}
                width={PLATEAU_IMAGE.width}
              />
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="bg-canvas pb-28 pt-24">
        <div className="mx-auto max-w-5xl px-6 text-center lg:px-8">
          <FadeIn>
            <h2 className="mx-auto max-w-3xl text-[clamp(1.5rem,2.2vw+1rem,2.25rem)] font-bold tracking-[-0.03em] text-fg">
              Find all six fits to grow to the next stage
            </h2>
            <div className="mx-auto mt-14 grid max-w-5xl gap-8 sm:grid-cols-2 sm:gap-10">
              <TiltImage
                alt={STACK_ONE.alt}
                height={STACK_ONE.height}
                imageClassName={marketingImageClass}
                sizes="(max-width: 640px) 100vw, 50vw"
                src={STACK_ONE.src}
                width={STACK_ONE.width}
              />
              <TiltImage
                alt={STACK_TWO.alt}
                height={STACK_TWO.height}
                imageClassName={marketingImageClass}
                sizes="(max-width: 640px) 100vw, 50vw"
                src={STACK_TWO.src}
                width={STACK_TWO.width}
              />
            </div>
            <div className="mx-auto mt-10 max-w-3xl">
              <TiltImage
                alt={STACK_FIVE.alt}
                height={STACK_FIVE.height}
                imageClassName={marketingImageClass}
                sizes="(max-width: 768px) 100vw, 768px"
                src={STACK_FIVE.src}
                width={STACK_FIVE.width}
              />
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
