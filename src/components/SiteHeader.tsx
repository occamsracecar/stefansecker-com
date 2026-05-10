import Image from "next/image";
import Link from "next/link";

import { NAV_LINKS, SITE_BRAND, SITE_LOGO_SRC } from "@/lib/site";

/**
 * Sticky header with logo lockup and primary route navigation (desktop-first, wraps on small screens).
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-[color-mix(in_oklab,var(--foreground)_12%,transparent)] bg-[color-mix(in_oklab,var(--background)_88%,transparent)] backdrop-blur-md supports-[backdrop-filter]:bg-[color-mix(in_oklab,var(--background)_72%,transparent)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-[var(--accent)] focus:px-3 focus:py-2 focus:text-[var(--accent-foreground)]"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-[var(--header-height)] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-3 transition-opacity hover:opacity-90"
        >
          <Image
            src={SITE_LOGO_SRC}
            alt=""
            width={44}
            height={44}
            className="h-10 w-10 shrink-0 object-contain"
            priority
          />
          <span className="truncate font-semibold leading-snug tracking-tight text-[var(--foreground)] sm:max-w-none sm:text-[0.95rem]">
            {SITE_BRAND}
          </span>
        </Link>
        <nav
          aria-label="Primary"
          className="flex flex-wrap items-center justify-end gap-x-5 gap-y-2 text-sm font-semibold"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[color-mix(in_oklab,var(--foreground)_72%,transparent)] transition-colors hover:text-[var(--foreground)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
