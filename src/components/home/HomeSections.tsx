import Link from "next/link";

/**
 * Hero-style offer section for the channel-fit sprint (mirrors the legacy homepage primary CTA).
 */
function ChannelFitSection() {
  return (
    <section
      className="border-b border-[color-mix(in_oklab,var(--foreground)_10%,transparent)] py-16 sm:py-24"
      aria-labelledby="channel-fit-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h1
          id="channel-fit-heading"
          className="font-serif text-4xl font-medium tracking-tight text-[var(--foreground)] sm:text-5xl sm:leading-[1.08]"
        >
          Find channel-Fit in a one week sprint
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[color-mix(in_oklab,var(--foreground)_72%,transparent)]">
          Most SaaS startups spend six months aimlessly experimenting with channels.
        </p>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[color-mix(in_oklab,var(--foreground)_72%,transparent)]">
          Get to traction faster, by methodically defining and validating your high potential channels.
        </p>
        <div className="mt-10">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-7 py-3 text-sm font-semibold text-[var(--accent-foreground)] shadow-sm transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-md"
          >
            I need strategic growth advice
          </Link>
        </div>
      </div>
    </section>
  );
}

/**
 * Secondary homepage panel focused on GEO / LLM visibility (copied from the Squarespace homepage structure).
 */
function GeoSection() {
  return (
    <section
      className="border-b border-[color-mix(in_oklab,var(--foreground)_10%,transparent)] py-16 sm:py-24"
      aria-labelledby="geo-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2
          id="geo-heading"
          className="font-serif text-3xl font-medium tracking-tight text-[var(--foreground)] sm:text-4xl"
        >
          GEO: Increase your visibility in ChatGPT (and other LLMs)
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[color-mix(in_oklab,var(--foreground)_72%,transparent)]">
          Most SaaS startups spend six months aimlessly experimenting with channels.
        </p>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[color-mix(in_oklab,var(--foreground)_72%,transparent)]">
          Get to traction faster, by methodically defining and validating your high potential channels.
        </p>
        <div className="mt-10">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-7 py-3 text-sm font-semibold text-[var(--accent-foreground)] shadow-sm transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-md"
          >
            I need strategic growth advice
          </Link>
        </div>
      </div>
    </section>
  );
}

/**
 * Social proof band listing representative companies (names only; logos can be swapped later).
 */
function CompaniesSection() {
  const companies = ["Sellics", "sibe.io", "Amazon advertisers & PPC teams", "B2B SaaS go-to-market"];

  return (
    <section
      className="border-b border-[color-mix(in_oklab,var(--foreground)_10%,transparent)] py-14 sm:py-20"
      aria-labelledby="companies-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2
          id="companies-heading"
          className="text-center font-serif text-2xl font-medium tracking-tight text-[var(--foreground)] sm:text-3xl"
        >
          Companies I have worked with
        </h2>
        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-3 sm:grid-cols-2">
          {companies.map((name) => (
            <div
              key={name}
              className="rounded-2xl border border-[color-mix(in_oklab,var(--foreground)_14%,transparent)] bg-[color-mix(in_oklab,var(--foreground)_4%,transparent)] px-6 py-5 text-center text-sm font-semibold text-[color-mix(in_oklab,var(--foreground)_82%,transparent)]"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Plateau narrative with a deep link into the Sellics growth-model case study.
 */
function PlateauSection() {
  return (
    <section
      className="border-b border-[color-mix(in_oklab,var(--foreground)_10%,transparent)] py-16 sm:py-24"
      aria-labelledby="plateau-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2
          id="plateau-heading"
          className="font-serif text-3xl font-medium tracking-tight text-[var(--foreground)] sm:text-4xl"
        >
          Most SaaS don’t survive a growth plateau
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[color-mix(in_oklab,var(--foreground)_72%,transparent)]">
          When funnel tactics stop compounding, the fix is rarely “more budget”. Revisit how market, product,
          model, and channel fit together — then rebuild loops intentionally.
        </p>
        <div className="mt-8">
          <Link
            href="/case-studies/breaking-through-a-growth-plateau-saas"
            className="inline-flex items-center justify-center rounded-full border border-[color-mix(in_oklab,var(--foreground)_22%,transparent)] px-7 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[color-mix(in_oklab,var(--foreground)_40%,transparent)]"
          >
            Read the growth model case study
          </Link>
        </div>
      </div>
    </section>
  );
}

/**
 * Closing homepage section anchoring the “six fits” narrative to long-form content.
 */
function SixFitsSection() {
  return (
    <section className="py-16 sm:py-24" aria-labelledby="six-fits-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2
          id="six-fits-heading"
          className="font-serif text-3xl font-medium tracking-tight text-[var(--foreground)] sm:text-4xl"
        >
          Find all six fits to grow to the next stage
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[color-mix(in_oklab,var(--foreground)_72%,transparent)]">
          Use the Four Fits as a diagnostic: align market–product, market–model, product–channel, and model–channel.
          When each layer reinforces the others, acquisition stops feeling like pushing water uphill.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/case-studies/breaking-through-a-growth-plateau-saas"
            className="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-7 py-3 text-sm font-semibold text-[var(--accent-foreground)] shadow-sm transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-md"
          >
            Explore the framework write-up
          </Link>
          <Link
            href="/blog"
            className="inline-flex items-center justify-center rounded-full border border-[color-mix(in_oklab,var(--foreground)_22%,transparent)] px-7 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[color-mix(in_oklab,var(--foreground)_40%,transparent)]"
          >
            Browse articles
          </Link>
        </div>
      </div>
    </section>
  );
}

/**
 * Composes all homepage sections migrated from the legacy Squarespace landing page.
 */
export function HomeSections() {
  return (
    <>
      <ChannelFitSection />
      <GeoSection />
      <CompaniesSection />
      <PlateauSection />
      <SixFitsSection />
    </>
  );
}
