"use client";

import { Check, Copy } from "lucide-react";
import { useCallback, useRef, useState, type ReactNode } from "react";

type CodeBlockProps = {
  /** Inner nodes from the original `<pre>` (often a `<code>` tree). */
  children: ReactNode;
};

/**
 * Wraps legacy `<pre>` content with a low-contrast copy control; keeps monospace
 * readable on dark case-study pages.
 */
export function CodeBlock({ children }: CodeBlockProps) {
  const preRef = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);

  const onCopy = useCallback(async () => {
    const el = preRef.current;
    if (!el) return;
    const text = el.innerText;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }, []);

  return (
    <div className="group relative my-5">
      <button
        aria-label={copied ? "Copied" : "Copy code"}
        className="absolute right-2 top-2 z-[1] flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.06] px-2 py-1 text-xs font-medium text-zinc-400 opacity-0 backdrop-blur-sm transition hover:bg-white/[0.1] hover:text-zinc-200 focus:opacity-100 focus:outline-none focus-visible:ring-1 focus-visible:ring-white/30 group-hover:opacity-100"
        onClick={onCopy}
        type="button"
      >
        {copied ? (
          <Check aria-hidden className="size-3.5 text-accent" strokeWidth={2} />
        ) : (
          <Copy aria-hidden className="size-3.5" strokeWidth={2} />
        )}
        {copied ? "Copied" : "Copy"}
      </button>
      <pre
        className="legacy-pre overflow-x-auto rounded-xl border border-white/10 bg-black/60 p-4 pr-14 pt-4 font-mono text-[0.8125rem] leading-relaxed text-zinc-300 [tab-size:2]"
        ref={preRef}
      >
        {children}
      </pre>
    </div>
  );
}
