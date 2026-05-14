"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import {
  PRIMARY_NAV,
  RESOURCE_NAV,
  SITE_NAME,
  SITE_TAGLINE,
} from "@/lib/site";

/**
 * Global marketing navigation with a desktop “Resources” dropdown and a compact mobile drawer.
 */
export function SiteNavbar() {
  const resourcesId = useId();
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const resourcesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!resourcesOpen) return;

    function handlePointerDown(event: MouseEvent) {
      if (!resourcesRef.current?.contains(event.target as Node)) {
        setResourcesOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setResourcesOpen(false);
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [resourcesOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/55 backdrop-blur-md supports-[backdrop-filter]:bg-black/45">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-6 px-6 py-5 lg:px-8">
        <Link className="group flex flex-col leading-tight" href="/">
          <span className="text-sm font-semibold tracking-tight text-white transition-colors group-hover:text-zinc-200">
            {SITE_NAME}
          </span>
          <span className="text-xs font-medium text-faint">{SITE_TAGLINE}</span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 text-sm font-medium text-muted md:flex"
        >
          {PRIMARY_NAV.map((item) => (
            <Link
              className="transition-colors hover:text-accent"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}

          <div className="relative" ref={resourcesRef}>
            <button
              aria-controls={resourcesId}
              aria-expanded={resourcesOpen}
              className="inline-flex items-center gap-1 rounded-md px-1 py-1 text-muted transition-colors hover:text-accent"
              onClick={() => setResourcesOpen((open) => !open)}
              type="button"
            >
              Resources
              <ChevronDown
                aria-hidden
                className={`size-4 transition-transform ${resourcesOpen ? "rotate-180" : ""}`}
              />
            </button>

            <AnimatePresence>
              {resourcesOpen ? (
                <motion.div
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute right-0 mt-3 w-52 overflow-hidden rounded-xl border border-white/10 bg-black/90 shadow-2xl shadow-black/50 ring-1 ring-white/5 backdrop-blur-md"
                  exit={{ opacity: 0, y: 6 }}
                  id={resourcesId}
                  initial={{ opacity: 0, y: 6 }}
                  role="menu"
                  transition={{ duration: 0.16, ease: "easeOut" }}
                >
                  <div className="flex flex-col py-2">
                    {RESOURCE_NAV.map((item) => (
                      <Link
                        className="px-4 py-2 text-sm text-muted transition-colors hover:bg-white/5 hover:text-accent"
                        href={item.href}
                        key={item.href}
                        onClick={() => setResourcesOpen(false)}
                        role="menuitem"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </nav>

        <button
          aria-controls="mobile-nav"
          aria-expanded={mobileOpen}
          className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/5 p-2 text-zinc-100 transition-colors hover:bg-white/10 md:hidden"
          onClick={() => setMobileOpen((open) => !open)}
          type="button"
        >
          <span className="sr-only">Toggle navigation</span>
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            animate={{ opacity: 1, height: "auto" }}
            className="border-t border-white/10 bg-canvas md:hidden"
            exit={{ opacity: 0, height: 0 }}
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <div className="mx-auto flex max-w-5xl flex-col gap-1 px-6 py-4 text-sm font-medium text-muted">
              {PRIMARY_NAV.map((item) => (
                <Link
                  className="rounded-lg px-2 py-2 hover:bg-white/5 hover:text-accent"
                  href={item.href}
                  key={item.href}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-2 border-t border-white/10 pt-3 text-xs font-semibold uppercase tracking-wide text-faint">
                Resources
              </div>
              {RESOURCE_NAV.map((item) => (
                <Link
                  className="rounded-lg px-2 py-2 hover:bg-white/5 hover:text-accent"
                  href={item.href}
                  key={item.href}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
