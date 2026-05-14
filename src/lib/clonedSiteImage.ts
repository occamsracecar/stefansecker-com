/**
 * Builds a URL under `public/cloned-site-images/`.
 *
 * Clone filenames may contain literal `+` and percent-encoded glyphs (e.g. `%281` for
 * an opening parenthesis in the file name). Those sequences must not appear raw in a
 * URL path, or decoders map `%28` to `(` and the file is not found on disk.
 */
export function clonedSiteImageUrl(filename: string): string {
  return `/cloned-site-images/${encodeURIComponent(filename)}`;
}
