import type { Config } from "tailwindcss";

/**
 * Tailwind v4: canonical colors and typography tokens live in `src/app/globals.css`
 * (`@import "tailwindcss"` + `@theme inline`). This file keeps the standard `content`
 * paths for tooling and parity with typical Next.js + Tailwind setups.
 */
export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
} satisfies Config;
