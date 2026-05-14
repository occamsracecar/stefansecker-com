import Link from "next/link";
import {
  FOOTER_EXPLORE,
  FOOTER_RESOURCES,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TAGLINE,
} from "@/lib/site";

/**
 * Site-wide footer with two link columns and a brand column, modeled on stefansecker.com’s IA.
 */
export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-canvas">
      <div className="mx-auto grid w-full max-w-5xl gap-12 px-6 py-16 md:grid-cols-3 lg:px-8">
        <div className="space-y-4">
          <div>
            <p className="text-sm font-semibold tracking-tight text-fg">{SITE_NAME}</p>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-faint">
              {SITE_TAGLINE}
            </p>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted">{SITE_DESCRIPTION}</p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-faint">Explore</p>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            {FOOTER_EXPLORE.map((item) => (
              <li key={item.href}>
                <Link className="transition-colors hover:text-accent" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-faint">Resources</p>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            {FOOTER_RESOURCES.map((item) => (
              <li key={item.href}>
                <Link className="transition-colors hover:text-accent" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-5xl px-6 py-6 text-xs text-faint lg:px-8">
          <p>© {year} {SITE_NAME}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
