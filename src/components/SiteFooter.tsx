import Link from "next/link";

import { CONTACT_EMAIL, NAV_LINKS, SITE_BRAND, SITE_NAME } from "@/lib/site";

/**
 * Site footer with secondary navigation and a lightweight legal/copyright line.
 */
export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[color-mix(in_oklab,var(--foreground)_12%,transparent)] py-12">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        <div>
          <p className="font-semibold text-[var(--foreground)]">{SITE_BRAND}</p>
          <p className="mt-2 text-sm leading-relaxed text-[color-mix(in_oklab,var(--foreground)_58%,transparent)]">
            Strategic growth for SaaS teams — experiments that respect constraints and compound over time.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-[var(--foreground)]">Explore</p>
          <ul className="mt-3 space-y-2 text-sm">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-[color-mix(in_oklab,var(--foreground)_72%,transparent)] transition-colors hover:text-[var(--foreground)]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-[var(--foreground)]">Contact</p>
          <a
            className="mt-3 inline-block text-sm font-semibold text-[var(--accent)] underline decoration-[color-mix(in_oklab,var(--accent)_45%,transparent)] underline-offset-4 hover:decoration-[var(--accent)]"
            href={`mailto:${CONTACT_EMAIL}`}
          >
            {CONTACT_EMAIL}
          </a>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-6xl px-4 text-center text-xs text-[color-mix(in_oklab,var(--foreground)_48%,transparent)] sm:px-6 sm:text-left">
        © {year} {SITE_NAME}. All rights reserved.
      </div>
    </footer>
  );
}
