import parse, {
  type DOMNode,
  domToReact,
  type HTMLReactParserOptions,
} from "html-react-parser";
import { CodeBlock } from "@/components/CodeBlock";
import { TiltImage } from "@/components/ui/TiltImage";

type LegacyHtmlBodyProps = {
  /** HTML string (typically `<article class="legacy-html">…`). */
  html: string;
  /**
   * When true, `<img>` nodes render as `TiltImage` (tilt + click zoom). Use for blog,
   * case studies, and other long-form bodies with figures.
   */
  tiltImages?: boolean;
};

/**
 * Parses a dimension attribute; returns `fallback` if missing or invalid.
 */
function parseImgDimension(value: string | undefined, fallback: number): number {
  if (value == null || value === "") return fallback;
  const n = Number.parseInt(value, 10);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

/**
 * Renders trusted legacy HTML from Markdown exports (Squarespace scrape) into React nodes.
 * Replaces `<pre>` with `CodeBlock`; optionally replaces `<img>` with `TiltImage` for figures.
 */
export function LegacyHtmlBody({ html, tiltImages = false }: LegacyHtmlBodyProps) {
  let preIndex = 0;
  let imgIndex = 0;

  const options: HTMLReactParserOptions = {
    replace(domNode) {
      if (domNode.type === "tag" && domNode.name === "pre") {
        const key = `legacy-pre-${preIndex++}`;
        return (
          <CodeBlock key={key}>
            {domToReact(domNode.children as DOMNode[], options)}
          </CodeBlock>
        );
      }

      if (tiltImages && domNode.type === "tag" && domNode.name === "img") {
        const attribs = (domNode as { attribs?: Record<string, string> }).attribs ?? {};
        const src = attribs.src;
        if (!src) return undefined;
        const key = `legacy-img-${imgIndex++}-${src.slice(0, 48)}`;
        const w = parseImgDimension(attribs.width, 1600);
        const h = parseImgDimension(attribs.height, 900);
        return (
          <TiltImage
            alt={attribs.alt ?? ""}
            height={h}
            key={key}
            sizes="(max-width: 768px) 100vw, 42rem"
            src={src}
            width={w}
          />
        );
      }

      return undefined;
    },
  };

  return <>{parse(html, options)}</>;
}
