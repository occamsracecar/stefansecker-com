# Function index — stefansecker-com

Quick map for LLMs and humans: symbols and file paths.

## `src/lib/site.ts`

| Symbol | Kind | Description |
|--------|------|-------------|
| `SITE_URL` | const | Canonical origin for metadata and absolute URLs. |
| `SITE_NAME` | const | Short proper name. |
| `SITE_BRAND` | const | Full brand line for titles and header. |
| `SITE_DESCRIPTION` | const | Default SEO description. |
| `SITE_LOGO_SRC` | const | Remote logo URL (Squarespace CDN) until replaced. |
| `CONTACT_EMAIL` | const | Primary email used by mailto + contact form. |
| `NAV_LINKS` | const | Header/footer navigation targets. |

## `src/lib/content.ts`

| Symbol | Kind | Description |
|--------|------|-------------|
| `ContentMeta` | type | Shared frontmatter shape (`slug`, `title`, `description`, `date`). |
| `ContentDocument` | type | Parsed markdown (`meta`, `body`). |
| `listMarkdownCollection` | function | Lists & parses all `.md` files in `content/<subdir>`, newest first. |
| `getMarkdownDocument` | function | Reads a single markdown file by slug or returns `null`. |

## `src/lib/date.ts`

| Symbol | Kind | Description |
|--------|------|-------------|
| `formatIsoDate` | function | Formats `YYYY-MM-DD` for article bylines. |

## `src/lib/growth-hacks.ts`

| Symbol | Kind | Description |
|--------|------|-------------|
| `GrowthHackCard` | type | Card title/description/href. |
| `GROWTH_HACK_CARDS` | const | Curated internal links for `/growth-hacks`. |

## `src/app/layout.tsx`

| Symbol | Kind | Description |
|--------|------|-------------|
| `metadata` | export | Root Next.js `Metadata` using `SITE_BRAND`. |
| `RootLayout` | component | Fonts, global CSS, `SiteHeader`, `children`, `SiteFooter`. |

## `src/app/page.tsx`

| Symbol | Kind | Description |
|--------|------|-------------|
| `Home` | component | Homepage wrapping `HomeSections`. |

## `src/app/blog/page.tsx`

| Symbol | Kind | Description |
|--------|------|-------------|
| `metadata` | export | Blog index metadata. |
| `BlogIndexPage` | component | Lists posts from `content/blog`. |

## `src/app/blog/[slug]/page.tsx`

| Symbol | Kind | Description |
|--------|------|-------------|
| `generateStaticParams` | function | SSG paths for each blog slug. |
| `generateMetadata` | function | Per-post SEO metadata + canonical URL. |
| `BlogPostPage` | component | Renders markdown article via `MarkdownBody`. |

## `src/app/case-studies/page.tsx`

| Symbol | Kind | Description |
|--------|------|-------------|
| `metadata` | export | Case study index metadata. |
| `CaseStudiesIndexPage` | component | Lists studies from `content/case-studies`. |

## `src/app/case-studies/[slug]/page.tsx`

| Symbol | Kind | Description |
|--------|------|-------------|
| `generateStaticParams` | function | SSG paths for each case study slug. |
| `generateMetadata` | function | Per-study SEO metadata + canonical URL. |
| `CaseStudyPage` | component | Renders markdown case study via `MarkdownBody`. |

## `src/app/growth-hacks/page.tsx`

| Symbol | Kind | Description |
|--------|------|-------------|
| `metadata` | export | Growth hacks collection metadata. |
| `GrowthHacksPage` | component | Card grid linking to articles/case studies. |

## `src/app/contact/page.tsx`

| Symbol | Kind | Description |
|--------|------|-------------|
| `metadata` | export | Contact route metadata. |
| `ContactPage` | component | Legacy headline + `ContactForm`. |

## `src/app/sitemap.ts`

| Symbol | Kind | Description |
|--------|------|-------------|
| `sitemap` | function | Builds absolute URLs for static + markdown routes. |

## `src/app/robots.ts`

| Symbol | Kind | Description |
|--------|------|-------------|
| `robots` | function | Allows all agents and references sitemap URL. |

## `src/components/`

| File | Export | Description |
|------|--------|-------------|
| `SiteHeader.tsx` | `SiteHeader` | Logo + primary navigation. |
| `SiteFooter.tsx` | `SiteFooter` | Explore links + email. |
| `MarkdownBody.tsx` | `MarkdownBody` | `react-markdown` renderer with site typography. |
| `ContactForm.tsx` | `ContactForm` | Client form → `mailto:` handoff. |

## `src/components/home/HomeSections.tsx`

| Symbol | Kind | Description |
|--------|------|-------------|
| `ChannelFitSection` | component | Homepage hero offer + CTA. |
| `GeoSection` | component | GEO / LLM visibility panel. |
| `CompaniesSection` | component | Social proof band (names). |
| `PlateauSection` | component | Plateau narrative + deep link. |
| `SixFitsSection` | component | Six fits CTA + links. |
| `HomeSections` | component | Composes all homepage sections. |

## `content/`

| Path | Description |
|------|-------------|
| `content/blog/*.md` | Blog posts with YAML frontmatter (`title`, `description`, `date`). |
| `content/case-studies/*.md` | Case studies with YAML frontmatter. |
