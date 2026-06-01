# Function index — stefansecker-com

Quick map for LLMs and humans: symbols and file paths.

## `scripts/ingest_clone_to_markdown.py`

| Symbol | Kind | Description |
|--------|------|-------------|
| `main` | script | Copies images to `public/cloned-site-images/`, walks clone HTML blocks, emits semantic HTML (`article-body`, `content-figure`, `content-table`, `content-cta`) into `content/{blog\|case-studies}/<slug>.md` with YAML frontmatter; rewrites image paths and internal links. |
| `scrub_tree` | function | Strips non-semantic attributes on a subtree; includes the root tag (needed so code-block `<table>` roots get `content-table`). |
| `semantic_article_body` | function | Maps `.sqs-col-12` block children through `render_clean_block` into a single `article-body` div. |

## `tailwind.config.ts`

| Symbol | Kind | Description |
|--------|------|-------------|
| `default` | config | `content` globs; semantic colors live in `globals.css` `@theme inline` (Tailwind v4). |

## `src/app/globals.css`

| Symbol | Kind | Description |
|--------|------|-------------|
| `@import "tailwindcss"` | directive | Tailwind v4 entry. |
| `:root` / `@theme inline` | tokens | Dark canvas, `fg` / `muted` / `faint`, **lime accent** `#00d492` + hover, Geist fonts. |
| `@keyframes site-nimbus-drift` | animation | Very slow radial “light ray” pulse (respects reduced motion). |
| `article.legacy-html` | rules | Dark prose; **accent** links/blockquotes/CTAs; `pre` via `CodeBlock`. |

## `src/lib/site.ts`

| Symbol | Kind | Description |
|--------|------|-------------|
| `SITE_URL` | const | Canonical marketing origin. |
| `SITE_NAME` | const | Short brand name for chrome + footer. |
| `SITE_TAGLINE` | const | Supporting brand line. |
| `SITE_DESCRIPTION` | const | Default SEO + footer blurb. |
| `PRIMARY_NAV` | const | Header links beside Resources. |
| `RESOURCE_NAV` | const | Dropdown destinations. |
| `FOOTER_EXPLORE` | const | Footer column links. |
| `FOOTER_RESOURCES` | const | Footer resource links. |

## `src/lib/content.ts`

| Symbol | Kind | Description |
|--------|------|-------------|
| `ContentCollection` | type | `"blog"` \| `"case-studies"`. |
| `ContentFrontmatter` | type | Slug, title, description, collection, optional `publishedOn`. |
| `ContentDocument` | type | Frontmatter + `html` body string. |
| `getContentSlugs` | function | Lists `.md` filenames for a collection. |
| `getContentDocument` | function | Reads and parses a single Markdown file. |
| `listContentDocuments` | function | Loads every document in a collection. |
| `listContentSummaries` | function | Frontmatter only for index pages. |

## `src/lib/growth-hacks.ts`

| Symbol | Kind | Description |
|--------|------|-------------|
| `GrowthHackCard` | type | Card title + `frontSrc` path under `public/cloned-site-images/`. |
| `GROWTH_HACK_DECK_BACK_SRC` | const | Shared back image URL for flip cards. |
| `listGrowthHackCards` | function | Curated cards for `/growth-hacks`. |

## `src/lib/homepage.ts`

| Symbol | Kind | Description |
|--------|------|-------------|
| `HomeCarouselLogo` | type | Alt text, Squarespace CDN `src`, intrinsic dimensions. |
| `listHomeCarouselLogos` | function | Ordered slides for the homepage company logo marquee. |

## `src/lib/clonedSiteImage.ts`

| Symbol | Kind | Description |
|--------|------|-------------|
| `clonedSiteImageUrl` | function | Returns `/cloned-site-images/…` with basename `encodeURIComponent` for safe static paths. |

## `src/lib/contactEnv.ts`

| Symbol | Kind | Description |
|--------|------|-------------|
| `getResendEnv` | function | Reads Resend-related `process.env[...]` at runtime (avoids build-time inlining). |
| `isResendFullyConfigured` | function | True when API key and to/from addresses are all set. |

## `src/lib/contactValidation.ts`

| Symbol | Kind | Description |
|--------|------|-------------|
| `validateContactPayload` | function | Parses contact JSON; name/email/message length and format. |
| `escapeHtmlForEmail` | function | Escapes user text for HTML email bodies. |

## `src/app/api/contact/route.ts`

| Symbol | Kind | Description |
|--------|------|-------------|
| `GET` | handler | **Development only:** JSON listing which Resend env vars are missing (no secrets). |
| `POST` | handler | Validates body; Resend send with `reply_to` array; on Resend failure returns `RESEND_ERROR` and `details` (dev only) from API body. |

## `src/components/SiteNavbar.tsx`

| Symbol | Kind | Description |
|--------|------|-------------|
| `SiteNavbar` | component | Sticky frosted black nav; `text-muted` links, `max-w-5xl` shell. |

## `src/components/SiteFooter.tsx`

| Symbol | Kind | Description |
|--------|------|-------------|
| `SiteFooter` | component | `bg-canvas` three-column footer, `border-white/10`, muted links. |

## `src/components/FadeIn.tsx`

| Symbol | Kind | Description |
|--------|------|-------------|
| `FadeIn` | component | Subtle `whileInView` fade-up; plain wrapper when `prefers-reduced-motion`. |

## `src/components/CodeBlock.tsx`

| Symbol | Kind | Description |
|--------|------|-------------|
| `CodeBlock` | component | Client wrapper for legacy `<pre>`: copy button, dark panel, monospace. |

## `src/components/GrowthHackFlipCard.tsx`

| Symbol | Kind | Description |
|--------|------|-------------|
| `GrowthHackFlipCard` | component | Client flip card (`object-contain`); each face uses `TiltImage` fill + `zoomable={false}` so flip stays the only click target. |

## `src/components/CompanyLogoMarquee.tsx`

| Symbol | Kind | Description |
|--------|------|-------------|
| `CompanyLogoMarquee` | component | White logo strip (raster mats blend); marquee + reduced-motion grid. |

## `src/components/ContactForm.tsx`

| Symbol | Kind | Description |
|--------|------|-------------|
| `ContactForm` | component | Dark glass fields; white `rounded-md` submit; posts JSON to `/api/contact`. |

## `src/components/ExpandableDiagramImage.tsx`

| Symbol | Kind | Description |
|--------|------|-------------|
| `ExpandableDiagramImage` | component | Thumbnail opens a `<dialog>` with a larger `object-contain` image (About diagrams). |

## `src/components/ui/TiltImage.tsx`

| Symbol | Kind | Description |
|--------|------|-------------|
| `TiltImage` | component | Client `next/image`: ≤5° tilt + glare, spring motion; optional zoom `<dialog>`; `fill` + `zoomable` + `clipClassName` for embedded surfaces (flip cards). |

## `src/components/LegacyHtmlBody.tsx`

| Symbol | Kind | Description |
|--------|------|-------------|
| `parseImgDimension` | function | Parses `width`/`height` attributes for legacy `<img>` → `TiltImage` mapping. |
| `LegacyHtmlBody` | component | `html-react-parser`: `<pre>` → `CodeBlock`; optional `tiltImages` maps `<img>` → `TiltImage` (blog + case studies). |

## `src/app/layout.tsx`

| Symbol | Kind | Description |
|--------|------|-------------|
| `metadata` | export | Root SEO defaults + title template. |
| `RootLayout` | component | Geist Sans + Mono; `bg-canvas` + `text-muted` body shell. |

## `src/app/page.tsx`

| Symbol | Kind | Description |
|--------|------|-------------|
| `HomePage` | component | Homepage: AI-native growth hero, contact + LinkedIn CTAs, marquee, plateau/stack `TiltImage` figures. |

## `src/app/blog/page.tsx`

| Symbol | Kind | Description |
|--------|------|-------------|
| `metadata` | export | Blog index SEO. |
| `BlogIndexPage` | component | Lists posts from `content/blog/*.md`. |

## `src/app/blog/[slug]/page.tsx`

| Symbol | Kind | Description |
|--------|------|-------------|
| `generateStaticParams` | function | Enumerates `/blog/[slug]` from disk. |
| `generateMetadata` | function | Per-post SEO from frontmatter. |
| `BlogPostPage` | component | Renders Markdown HTML via `LegacyHtmlBody` with `tiltImages`. |

## `src/app/growth-hacks/page.tsx`

| Symbol | Kind | Description |
|--------|------|-------------|
| `metadata` | export | Growth hacks SEO. |
| `GrowthHacksPage` | component | Flip-card grid from `listGrowthHackCards`. |

## `src/app/case-studies/page.tsx`

| Symbol | Kind | Description |
|--------|------|-------------|
| `metadata` | export | Case study index SEO. |
| `CaseStudiesIndexPage` | component | Lists studies from `content/case-studies/*.md`. |

## `src/app/case-studies/[slug]/page.tsx`

| Symbol | Kind | Description |
|--------|------|-------------|
| `generateStaticParams` | function | Enumerates `/case-studies/[slug]` from disk. |
| `generateMetadata` | function | Per-study SEO from frontmatter. |
| `CaseStudyPage` | component | Renders Markdown HTML via `LegacyHtmlBody` with `tiltImages` (tilt + zoom figures). |

## `src/app/about/page.tsx`

| Symbol | Kind | Description |
|--------|------|-------------|
| `metadata` | export | About page SEO. |
| `AboutPage` | component | About narrative, compact headshot beside intro, expandable consulting diagrams. |

## `src/app/contact/page.tsx`

| Symbol | Kind | Description |
|--------|------|-------------|
| `metadata` | export | Contact SEO. |
| `ContactPage` | component | Renders `ContactForm` with optional `NEXT_PUBLIC_CONTACT_EMAIL` fallback. |
