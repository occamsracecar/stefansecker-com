/**
 * Formats an ISO date string for readable article bylines (locale-aware).
 *
 * @param isoDate - `YYYY-MM-DD` string from markdown frontmatter.
 */
export function formatIsoDate(isoDate: string): string {
  const ms = Date.parse(isoDate);
  if (Number.isNaN(ms)) return isoDate;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(ms));
}
