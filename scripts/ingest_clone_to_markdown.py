#!/usr/bin/env python3
"""
Ingest Squarespace HTML exports from cloned_site/content into Markdown files
with YAML frontmatter. Bodies are **semantic HTML** (no Squarespace layout
classes): paragraphs, headings, lists, tables, figures, and CTAs only.

Rewrites:
  - Squarespace image URLs -> /cloned-site-images/<filename> when the file exists
  - stefansecker.com absolute URLs -> same-path links for /blog/* and /case-studies/*
  - Common vector logo URLs -> local /cloned-site-images/* when present
"""

from __future__ import annotations

import html as html_module
import re
import shutil
from pathlib import Path
from urllib.parse import unquote, urlparse

import yaml
from bs4 import BeautifulSoup, Tag

ROOT = Path(__file__).resolve().parents[1]
CLONE_CONTENT = ROOT / "cloned_site" / "content"
CLONE_IMAGES = ROOT / "cloned_site" / "images"
OUT_BLOG = ROOT / "content" / "blog"
OUT_CASE = ROOT / "content" / "case-studies"
PUBLIC_IMAGES = ROOT / "public" / "cloned-site-images"

BLOG_SLUGS = [
    "how-to-build-a-viral-growth-loop-in-a-non-viral-b2b-saas",
    "9-lessons-from-growing-paid-search-for-saas-by-10x-in-3-years",
    "semrush-ai-toolkit-review",
]
CASE_SLUGS = [
    "implementing-a-viral-growth-loop",
    "programmatic-seo-b2b-saas",
    "breaking-through-a-growth-plateau-saas",
]

LOGO_ALIASES = {
    "https://www.vectorlogo.zone/logos/trello/trello-icon.svg": "trello-icon.svg",
    "https://upload.wikimedia.org/wikipedia/commons/e/e9/Notion-logo.svg": "Notion-logo.svg",
    "https://www.vectorlogo.zone/logos/dropbox/dropbox-icon.svg": "dropbox-icon.svg",
    "https://www.vectorlogo.zone/logos/drift/drift-icon.svg": "drift-icon.svg",
}


def image_basenames() -> set[str]:
    """Returns basenames present under cloned_site/images (files only)."""
    names: set[str] = set()
    if CLONE_IMAGES.is_dir():
        for p in CLONE_IMAGES.iterdir():
            if p.is_file():
                names.add(p.name)
    return names


def squarespace_basename(url: str) -> str | None:
    if "squarespace-cdn.com" not in url and "squarespace" not in url.lower():
        return None
    path = urlparse(url).path
    if not path:
        return None
    base = unquote(path.rsplit("/", 1)[-1])
    return base or None


def pick_img_url(tag: Tag) -> str | None:
    for attr in ("src", "data-src", "data-image"):
        v = tag.get(attr)
        if v and not v.startswith("data:"):
            return str(v)
    return None


def rewrite_images(tag: Tag, basenames: set[str]) -> None:
    url = pick_img_url(tag)
    if not url:
        return
    local = LOGO_ALIASES.get(url)
    if local and local in basenames:
        tag["src"] = f"/cloned-site-images/{local}"
        for a in ("data-src", "data-image", "srcset"):
            tag.attrs.pop(a, None)
        return
    base = squarespace_basename(url)
    if base and base in basenames:
        tag["src"] = f"/cloned-site-images/{base}"
        for a in ("data-src", "data-image", "srcset"):
            tag.attrs.pop(a, None)


def normalize_internal_href(href: str) -> str:
    if not href or href.startswith("#"):
        return href
    for prefix in (
        "https://www.stefansecker.com",
        "https://stefansecker.com",
        "http://www.stefansecker.com",
        "http://stefansecker.com",
    ):
        if href.startswith(prefix):
            href = href[len(prefix) :]
            break
    if href.startswith("/blog?"):
        return "/blog"
    if href.startswith("/case-studies?"):
        return "/case-studies"
    if href.startswith("/blog/") or href.startswith("/case-studies/"):
        q = href.find("?")
        if q != -1:
            href = href[:q]
        return href
    if href.startswith("/blog") and href != "/blog":
        return href.split("?", 1)[0]
    if href.startswith("/case-studies") and "/case-studies/" not in href:
        return "/case-studies"
    return href


def rewrite_links(tag: Tag) -> None:
    href = tag.get("href")
    if not href:
        return
    tag["href"] = normalize_internal_href(str(href))


def strip_noise(soup: BeautifulSoup) -> None:
    for el in soup.select("script, style"):
        el.decompose()


def rewrite_media_in_tree(root: Tag, basenames: set[str]) -> None:
    for img in root.find_all("img"):
        rewrite_images(img, basenames)
    for a in root.find_all("a"):
        rewrite_links(a)


def unwrap_all_divs(soup: BeautifulSoup) -> None:
    """Remove wrapper divs; keep semantic structure."""
    for _ in range(500):
        div = soup.find("div")
        if not div:
            break
        div.unwrap()


def scrub_attributes(tag: Tag) -> None:
    """Strip Squarespace / editor attributes; keep only what we need for the web."""
    if not isinstance(tag, Tag) or not tag.name:
        return
    name = tag.name.lower()
    keep: dict[str, str] = {}
    if name == "a":
        for k in ("href", "target", "rel"):
            if tag.get(k):
                keep[k] = str(tag[k])
    elif name == "img":
        if tag.get("src"):
            keep["src"] = str(tag["src"])
        if tag.get("alt") is not None:
            keep["alt"] = str(tag["alt"])
        keep["loading"] = "lazy"
        keep["decoding"] = "async"
    elif name in ("td", "th"):
        for k in ("colspan", "rowspan"):
            if tag.get(k):
                keep[k] = str(tag[k])
    elif name == "table":
        keep["class"] = "content-table"
    tag.attrs = keep


def scrub_tree(root: Tag) -> None:
    """Scrub attrs on `root` and every descendant (find_all omits the root itself)."""
    scrub_attributes(root)
    for el in root.find_all(True):
        if isinstance(el, Tag):
            scrub_attributes(el)


def unwrap_layout_divs(root: Tag) -> None:
    """Remove wrapper divs inside this subtree only."""
    for div in list(root.find_all("div", recursive=True))[::-1]:
        div.unwrap()


def unwrap_spans(root: Tag) -> None:
    """Remove editor spans (e.g. highlights) while keeping text."""
    for span in list(root.find_all("span", recursive=True))[::-1]:
        span.unwrap()


def clean_html_fragment_to_str(inner_html: str) -> str:
    """Parse inner HTML, drop layout divs/spans, scrub attrs."""
    soup = BeautifulSoup(f"<div>{inner_html}</div>", "html.parser")
    root = soup.div
    if not root:
        return ""
    unwrap_layout_divs(root)
    unwrap_spans(root)
    scrub_tree(root)
    return root.decode_contents().strip()


def render_image_block(block: Tag) -> str | None:
    img = block.find("img", src=True)
    if not img or not isinstance(img, Tag):
        return None
    src = str(img.get("src", ""))
    alt = html_module.escape(str(img.get("alt") or ""), quote=True)
    return f'<figure class="content-figure"><img src="{html_module.escape(src, quote=True)}" alt="{alt}" loading="lazy" decoding="async" /></figure>'


def render_button_block(block: Tag) -> str | None:
    a = block.find("a", href=True)
    if not a or not isinstance(a, Tag):
        return None
    sub = BeautifulSoup(str(a), "html.parser")
    at = sub.a
    if not at:
        return None
    rewrite_links(at)
    scrub_tree(sub)
    return f'<p class="content-cta">{str(at)}</p>'


def render_code_table_block(block: Tag) -> str | None:
    table = block.find("table")
    if not table or not isinstance(table, Tag):
        return None
    basenames = image_basenames()
    sub = BeautifulSoup(str(table), "html.parser")
    t = sub.table
    if not t:
        return None
    rewrite_media_in_tree(t, basenames)
    for lk in t.find_all("a"):
        rewrite_links(lk)
    unwrap_layout_divs(t)
    unwrap_spans(t)
    scrub_tree(t)
    return str(t)


def render_html_block(block: Tag) -> str | None:
    inner = block.select_one(".sqs-html-content")
    if not inner:
        return None
    inner_html = inner.decode_contents()
    if not inner_html.strip():
        return None
    return clean_html_fragment_to_str(inner_html)


def render_clean_block(block: Tag) -> str:
    """Turn one Squarespace block into a small HTML fragment."""
    classes = block.get("class") or []
    cs = " ".join(classes)

    if "html-block" in cs or "sqs-block-html" in cs:
        return (render_html_block(block) or "").strip()
    if "image-block" in cs or "sqs-block-image" in cs:
        return (render_image_block(block) or "").strip()
    if "button-block" in cs or "sqs-block-button" in cs:
        return (render_button_block(block) or "").strip()
    if "code-block" in cs or "sqs-block-code" in cs:
        return (render_code_table_block(block) or "").strip()
    return ""


def semantic_article_body(inner_root: Tag) -> str:
    """Walk main column blocks and emit clean HTML."""
    basenames = image_basenames()
    rewrite_media_in_tree(inner_root, basenames)
    for a in inner_root.find_all("a"):
        rewrite_links(a)

    col = inner_root.select_one(".sqs-col-12.span-12") or inner_root.select_one(
        "div.sqs-col-12"
    )
    if not col:
        inner_html = inner_root.decode_contents()
        body = clean_html_fragment_to_str(inner_html)
        return f'<div class="article-body">{body}</div>'

    parts: list[str] = []
    for child in col.children:
        if not isinstance(child, Tag) or child.name != "div":
            continue
        cls = child.get("class") or []
        if "sqs-block" not in cls:
            continue
        piece = render_clean_block(child)
        if piece:
            parts.append(piece)

    return '<div class="article-body">\n' + "\n\n".join(parts) + "\n</div>"


def extract_semantic_html(path: Path) -> str:
    """Load export, return cleaned HTML for the Markdown body (inside <article>)."""
    raw = path.read_text(encoding="utf-8", errors="replace")
    soup = BeautifulSoup(raw, "html.parser")
    main = soup.select_one("div.blog-item-content.e-content")
    if not main:
        raise SystemExit(f"No blog-item-content.e-content in {path}")
    inner = BeautifulSoup(str(main), "html.parser").select_one(
        "div.blog-item-content.e-content"
    )
    if not inner:
        raise SystemExit(f"Could not re-parse main content for {path}")
    strip_noise(inner)
    body = semantic_article_body(inner)
    return body


def first_text_block(soup: BeautifulSoup, max_len: int = 320) -> str:
    pre = soup.find("pre")
    if pre:
        t = pre.get_text(" ", strip=True)
    else:
        p = soup.find("p")
        if not p:
            return ""
        t = p.get_text(" ", strip=True)
    if len(t) > max_len:
        return t[: max_len - 1].rsplit(" ", 1)[0] + "…"
    return t


def entry_title(soup: BeautifulSoup) -> str:
    h = soup.find(class_="entry-title")
    if h:
        return h.get_text(strip=True)
    h1 = soup.find("h1")
    return h1.get_text(strip=True) if h1 else ""


def published_iso(soup: BeautifulSoup) -> str | None:
    t = soup.find("time", class_=re.compile("dt-published"))
    if t and t.get("datetime"):
        return str(t["datetime"])
    return None


def write_markdown(
    *,
    slug: str,
    collection: str,
    html_fragment: str,
    title: str,
    description: str,
    published_on: str | None,
) -> None:
    out_dir = OUT_BLOG if collection == "blog" else OUT_CASE
    out_dir.mkdir(parents=True, exist_ok=True)
    fm = {
        "slug": slug,
        "title": title,
        "description": description,
        "collection": collection,
    }
    if published_on:
        fm["publishedOn"] = published_on
    text = (
        "---\n"
        + yaml.safe_dump(fm, sort_keys=False, allow_unicode=True)
        + "---\n\n"
        + '<article class="legacy-html">\n'
        + html_fragment.strip()
        + "\n</article>\n"
    )
    (out_dir / f"{slug}.md").write_text(text, encoding="utf-8")


def sync_public_images() -> None:
    PUBLIC_IMAGES.mkdir(parents=True, exist_ok=True)
    if not CLONE_IMAGES.is_dir():
        return
    for p in CLONE_IMAGES.iterdir():
        if p.is_file():
            shutil.copy2(p, PUBLIC_IMAGES / p.name)


def main() -> None:
    sync_public_images()
    OUT_BLOG.mkdir(parents=True, exist_ok=True)
    OUT_CASE.mkdir(parents=True, exist_ok=True)

    for slug in BLOG_SLUGS:
        src = CLONE_CONTENT / f"{slug}.html"
        full = BeautifulSoup(src.read_text(encoding="utf-8", errors="replace"), "html.parser")
        title = entry_title(full)
        published = published_iso(full)
        body_html = extract_semantic_html(src)
        desc_soup = BeautifulSoup(body_html, "html.parser")
        desc = first_text_block(desc_soup)
        write_markdown(
            slug=slug,
            collection="blog",
            html_fragment=body_html,
            title=title,
            description=desc,
            published_on=published,
        )
        print(f"Wrote blog {slug}")

    for slug in CASE_SLUGS:
        src = CLONE_CONTENT / f"{slug}.html"
        full = BeautifulSoup(src.read_text(encoding="utf-8", errors="replace"), "html.parser")
        title = entry_title(full)
        published = published_iso(full)
        body_html = extract_semantic_html(src)
        desc_soup = BeautifulSoup(body_html, "html.parser")
        desc = first_text_block(desc_soup)
        write_markdown(
            slug=slug,
            collection="case-studies",
            html_fragment=body_html,
            title=title,
            description=desc,
            published_on=published,
        )
        print(f"Wrote case study {slug}")


if __name__ == "__main__":
    main()
