import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type MarkdownBodyProps = {
  /** Raw markdown string (without frontmatter). */
  markdown: string;
};

/**
 * Renders markdown with GitHub-flavored markdown enabled and typography tuned for long-form articles.
 */
export function MarkdownBody({ markdown }: MarkdownBodyProps) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        h2: (props) => (
          <h2
            className="font-serif mt-12 scroll-mt-28 text-2xl font-medium tracking-tight text-[var(--foreground)] first:mt-0 sm:text-[1.65rem]"
            {...props}
          />
        ),
        h3: (props) => (
          <h3
            className="font-serif mt-8 text-xl font-medium tracking-tight text-[var(--foreground)]"
            {...props}
          />
        ),
        h4: (props) => (
          <h4
            className="mt-6 text-base font-semibold tracking-tight text-[var(--foreground)]"
            {...props}
          />
        ),
        p: (props) => (
          <p
            className="mt-4 leading-relaxed text-[color-mix(in_oklab,var(--foreground)_82%,transparent)] first:mt-0"
            {...props}
          />
        ),
        ul: (props) => (
          <ul
            className="mt-4 list-disc space-y-2 pl-6 text-[color-mix(in_oklab,var(--foreground)_82%,transparent)]"
            {...props}
          />
        ),
        ol: (props) => (
          <ol
            className="mt-4 list-decimal space-y-2 pl-6 text-[color-mix(in_oklab,var(--foreground)_82%,transparent)]"
            {...props}
          />
        ),
        li: (props) => <li className="leading-relaxed" {...props} />,
        a: ({ href, children, ...rest }) => (
          <a
            href={href}
            className="font-medium text-[var(--accent)] underline decoration-[color-mix(in_oklab,var(--accent)_45%,transparent)] underline-offset-4 hover:decoration-[var(--accent)]"
            {...rest}
          >
            {children}
          </a>
        ),
        strong: (props) => (
          <strong className="font-semibold text-[var(--foreground)]" {...props} />
        ),
        blockquote: (props) => (
          <blockquote
            className="border-l-4 border-[color-mix(in_oklab,var(--accent)_55%,transparent)] pl-4 text-[color-mix(in_oklab,var(--foreground)_78%,transparent)]"
            {...props}
          />
        ),
        hr: () => (
          <hr className="my-10 border-[color-mix(in_oklab,var(--foreground)_14%,transparent)]" />
        ),
        table: (props) => (
          <div className="my-6 overflow-x-auto rounded-xl border border-[color-mix(in_oklab,var(--foreground)_14%,transparent)]">
            <table className="w-full border-collapse text-sm" {...props} />
          </div>
        ),
        thead: (props) => <thead className="bg-[color-mix(in_oklab,var(--foreground)_6%,transparent)]" {...props} />,
        th: (props) => (
          <th
            className="border-b border-[color-mix(in_oklab,var(--foreground)_14%,transparent)] px-4 py-3 text-left font-semibold text-[var(--foreground)]"
            {...props}
          />
        ),
        td: (props) => (
          <td
            className="border-b border-[color-mix(in_oklab,var(--foreground)_10%,transparent)] px-4 py-3 align-top text-[color-mix(in_oklab,var(--foreground)_82%,transparent)]"
            {...props}
          />
        ),
        pre: (props) => (
          <pre
            className="mt-6 overflow-x-auto rounded-xl border border-[color-mix(in_oklab,var(--foreground)_12%,transparent)] bg-[color-mix(in_oklab,var(--foreground)_6%,transparent)] p-4 text-[0.9em] leading-relaxed text-[var(--foreground)]"
            {...props}
          />
        ),
        code: ({ className, children, ...props }) => {
          const isBlock = Boolean(className);
          if (isBlock) {
            return (
              <code className={`font-mono ${className ?? ""}`} {...props}>
                {children}
              </code>
            );
          }
          return (
            <code
              className="rounded-md bg-[color-mix(in_oklab,var(--foreground)_8%,transparent)] px-1.5 py-0.5 font-mono text-[0.9em]"
              {...props}
            >
              {children}
            </code>
          );
        },
      }}
    >
      {markdown}
    </ReactMarkdown>
  );
}
