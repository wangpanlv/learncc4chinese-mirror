#!/usr/bin/env python3
from html.parser import HTMLParser
from pathlib import Path
from typing import Optional
from urllib.parse import urljoin, urlparse
import mimetypes
import re
import sys
import time
import urllib.error
import urllib.request


BASE_URL = "https://learn.shareai.run/zh/"
BASE_HOST = "learn.shareai.run"
OUTPUT_ROOT = Path("site-mirror") / BASE_HOST
MAX_PAGES = 500
MAX_ASSETS = 3000
DELAY_SECONDS = 0.15

BROWSER_HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/136.0.0.0 Safari/537.36"
    ),
    "Accept-Language": "zh-CN,zh;q=0.9",
}
RSC_HEADERS = {
    **BROWSER_HEADERS,
    "RSC": "1",
    "Next-Router-State-Tree": (
        "%5B%22%22%2C%7B%22children%22%3A%5B%22locale%22%2C%22zh%22%2C%22d%22%5D%7D%2Cnull%2Cnull%2Ctrue%5D"
    ),
}

CSS_URL_RE = re.compile(r"url\(([^)]+)\)")
RSC_ASSET_RE = re.compile(r'"(/_next/static/chunks/[^"]+)"')
JS_CHUNK_RE = re.compile(r'([0-9a-f]{16}\.js)')


class LinkParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.urls: set[str] = set()

    def handle_starttag(self, tag: str, attrs) -> None:
        attr_map = dict(attrs)
        for key in ("href", "src", "poster", "data-src"):
            value = attr_map.get(key)
            if value:
                self.urls.add(value)

        srcset = attr_map.get("srcset")
        if srcset:
            for item in srcset.split(","):
                candidate = item.strip().split(" ")[0]
                if candidate:
                    self.urls.add(candidate)


def normalize_url(raw_url: str, current_url: str) -> Optional[str]:
    if not raw_url:
        return None
    raw_url = raw_url.strip()
    if raw_url.startswith(("#", "javascript:", "mailto:", "tel:", "data:")):
        return None

    abs_url = urljoin(current_url, raw_url)
    parsed = urlparse(abs_url)

    if parsed.scheme not in ("http", "https"):
        return None
    if parsed.netloc != BASE_HOST:
        return None

    clean = parsed._replace(fragment="")
    return clean.geturl()


def should_visit(url: str) -> bool:
    parsed = urlparse(url)
    path = parsed.path

    if path.startswith("/zh/"):
        return True
    if path.startswith("/_next/"):
        return True
    if path in ("/favicon.ico", "/robots.txt", "/sitemap.xml"):
        return True
    return False


def is_html_like(content_type: str, url: str) -> bool:
    if "text/html" in content_type:
        return True
    parsed = urlparse(url)
    return parsed.path.startswith("/zh/") and "." not in Path(parsed.path).name


def is_css_like(content_type: str, url: str) -> bool:
    return "text/css" in content_type or urlparse(url).path.endswith(".css")


def is_js_like(content_type: str, url: str) -> bool:
    return (
        "javascript" in content_type
        or "ecmascript" in content_type
        or urlparse(url).path.endswith(".js")
    )


def output_path_for(url: str, content_type: str) -> Path:
    parsed = urlparse(url)
    path = parsed.path

    if not path or path == "/":
        return OUTPUT_ROOT / "index.html"

    if path.endswith("/"):
        return OUTPUT_ROOT / path.lstrip("/") / "index.html"

    filename = Path(path).name
    if "." not in filename and is_html_like(content_type, url):
        return OUTPUT_ROOT / path.lstrip("/") / "index.html"

    return OUTPUT_ROOT / path.lstrip("/")


def fetch(url: str):
    req = urllib.request.Request(url, headers=BROWSER_HEADERS)
    with urllib.request.urlopen(req, timeout=30) as response:
        content = response.read()
        content_type = response.headers.get("Content-Type", "").split(";")[0].lower()
        return content, content_type


def fetch_rsc_tree(url: str):
    req = urllib.request.Request(url, headers=RSC_HEADERS)
    with urllib.request.urlopen(req, timeout=30) as response:
        content = response.read()
        content_type = response.headers.get("Content-Type", "").split(";")[0].lower()
        return content, content_type


def save_file(path: Path, content: bytes) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(content)


def discover_from_html(html_text: str, current_url: str) -> set[str]:
    parser = LinkParser()
    parser.feed(html_text)
    found = set()
    for raw in parser.urls:
        normalized = normalize_url(raw, current_url)
        if normalized and should_visit(normalized):
            found.add(normalized)
    return found


def discover_from_css(css_text: str, current_url: str) -> set[str]:
    found = set()
    for match in CSS_URL_RE.findall(css_text):
        raw = match.strip().strip("'\"")
        normalized = normalize_url(raw, current_url)
        if normalized and should_visit(normalized):
            found.add(normalized)
    return found


def discover_from_rsc_text(rsc_text: str, current_url: str) -> set[str]:
    found = set()
    for match in RSC_ASSET_RE.findall(rsc_text):
        normalized = normalize_url(match, current_url)
        if normalized and should_visit(normalized):
            found.add(normalized)
    return found


def discover_from_js_text(js_text: str) -> set[str]:
    found = set()
    for filename in JS_CHUNK_RE.findall(js_text):
        found.add(f"https://{BASE_HOST}/_next/static/chunks/{filename}")
    return found


def page_tree_url_for(page_url: str) -> Optional[str]:
    parsed = urlparse(page_url)
    if not parsed.path.startswith("/zh/"):
        return None
    if not parsed.path.endswith("/"):
        return None
    return urljoin(page_url, "__next._tree.txt?_rsc=mirror")


def output_tree_path_for(page_url: str) -> Path:
    parsed = urlparse(page_url)
    path = parsed.path
    return OUTPUT_ROOT / path.lstrip("/") / "__next._tree.txt"


def auxiliary_rsc_targets(page_url: str) -> list[tuple[str, Path]]:
    parsed = urlparse(page_url)
    path = parsed.path

    if not path.startswith("/zh/") or not path.endswith("/"):
        return []

    base_dir = OUTPUT_ROOT / path.lstrip("/")
    targets: list[tuple[str, Path]] = []

    def add(name: str) -> None:
        url = urljoin(page_url, f"{name}?_rsc=mirror")
        targets.append((url, base_dir / name))

    add("__next._head.txt")

    if path == "/zh/":
        add("__next._head.txt")
        add("__next._index.txt")
        add("__next.$d$locale.txt")
        add("__next.$d$locale.!KGxlYXJuKQ.txt")
        add("__next.$d$locale.__PAGE__.txt")
        return targets

    # These intermediate App Router segment payloads are requested for
    # nested routes before page-specific payload files.
    add("__next._index.txt")
    add("__next.$d$locale.txt")
    add("__next.$d$locale.!KGxlYXJuKQ.txt")

    if path == "/zh/reference/":
        add("__next.$d$locale.!KGxlYXJuKQ.reference.txt")
        add("__next.$d$locale.!KGxlYXJuKQ.reference.__PAGE__.txt")
        return targets

    if path == "/zh/compare/":
        add("__next.$d$locale.!KGxlYXJuKQ.compare.txt")
        add("__next.$d$locale.!KGxlYXJuKQ.compare.__PAGE__.txt")
        return targets

    parts = [part for part in path.strip("/").split("/") if part]
    if len(parts) == 2 and parts[0] == "zh" and re.fullmatch(r"s\d+", parts[1]):
        add("__next.$d$locale.!KGxlYXJuKQ.$d$version.txt")
        add("__next.$d$locale.!KGxlYXJuKQ.$d$version.__PAGE__.txt")
        return targets

    if len(parts) == 3 and parts[0] == "zh" and parts[1] == "docs":
        add("__next.$d$locale.!KGxlYXJuKQ.docs.$d$slug.txt")
        add("__next.$d$locale.!KGxlYXJuKQ.docs.$d$slug.__PAGE__.txt")
        return targets

    return targets


def main() -> int:
    OUTPUT_ROOT.mkdir(parents=True, exist_ok=True)

    queue: list[str] = [BASE_URL]
    seen: set[str] = set()
    saved_pages = 0
    saved_assets = 0
    failures: list[tuple[str, str]] = []

    while queue:
        url = queue.pop(0)
        if url in seen:
            continue
        seen.add(url)

        try:
            content, content_type = fetch(url)
        except urllib.error.HTTPError as exc:
            failures.append((url, f"HTTP {exc.code}"))
            print(f"[FAIL] {url} -> HTTP {exc.code}", file=sys.stderr)
            continue
        except Exception as exc:  # noqa: BLE001
            failures.append((url, str(exc)))
            print(f"[FAIL] {url} -> {exc}", file=sys.stderr)
            continue

        out_path = output_path_for(url, content_type)
        save_file(out_path, content)

        if is_html_like(content_type, url):
            saved_pages += 1
            try:
                html_text = content.decode("utf-8")
            except UnicodeDecodeError:
                html_text = content.decode("utf-8", "ignore")
            discovered = discover_from_html(html_text, url)

            tree_url = page_tree_url_for(url)
            if tree_url:
                try:
                    tree_content, _tree_type = fetch_rsc_tree(tree_url)
                    tree_path = output_tree_path_for(url)
                    save_file(tree_path, tree_content)
                    print(
                        f"[OK] {tree_url} -> {tree_path.relative_to(OUTPUT_ROOT.parent)}"
                    )
                    try:
                        tree_text = tree_content.decode("utf-8")
                    except UnicodeDecodeError:
                        tree_text = tree_content.decode("utf-8", "ignore")
                    for discovered_url in discover_from_rsc_text(tree_text, tree_url):
                        if discovered_url not in seen and discovered_url not in queue:
                            queue.append(discovered_url)
                except urllib.error.HTTPError as exc:
                    failures.append((tree_url, f"HTTP {exc.code}"))
                    print(f"[FAIL] {tree_url} -> HTTP {exc.code}", file=sys.stderr)
                except Exception as exc:  # noqa: BLE001
                    failures.append((tree_url, str(exc)))
                    print(f"[FAIL] {tree_url} -> {exc}", file=sys.stderr)

            for aux_url, aux_path in auxiliary_rsc_targets(url):
                try:
                    aux_content, _aux_type = fetch_rsc_tree(aux_url)
                    save_file(aux_path, aux_content)
                    print(
                        f"[OK] {aux_url} -> {aux_path.relative_to(OUTPUT_ROOT.parent)}"
                    )
                    try:
                        aux_text = aux_content.decode("utf-8")
                    except UnicodeDecodeError:
                        aux_text = aux_content.decode("utf-8", "ignore")
                    for discovered_url in discover_from_rsc_text(aux_text, aux_url):
                        if discovered_url not in seen and discovered_url not in queue:
                            queue.append(discovered_url)
                except urllib.error.HTTPError as exc:
                    failures.append((aux_url, f"HTTP {exc.code}"))
                    print(f"[FAIL] {aux_url} -> HTTP {exc.code}", file=sys.stderr)
                except Exception as exc:  # noqa: BLE001
                    failures.append((aux_url, str(exc)))
                    print(f"[FAIL] {aux_url} -> {exc}", file=sys.stderr)
        elif is_css_like(content_type, url):
            saved_assets += 1
            try:
                css_text = content.decode("utf-8")
            except UnicodeDecodeError:
                css_text = content.decode("utf-8", "ignore")
            discovered = discover_from_css(css_text, url)
        elif is_js_like(content_type, url):
            saved_assets += 1
            try:
                js_text = content.decode("utf-8")
            except UnicodeDecodeError:
                js_text = content.decode("utf-8", "ignore")
            discovered = {
                discovered_url
                for discovered_url in discover_from_js_text(js_text)
                if should_visit(discovered_url)
            }
        else:
            saved_assets += 1
            discovered = set()

        for discovered_url in discovered:
            if discovered_url not in seen and discovered_url not in queue:
                if urlparse(discovered_url).path.startswith("/zh/") and saved_pages >= MAX_PAGES:
                    continue
                if not urlparse(discovered_url).path.startswith("/zh/") and saved_assets >= MAX_ASSETS:
                    continue
                queue.append(discovered_url)

        print(f"[OK] {url} -> {out_path.relative_to(OUTPUT_ROOT.parent)}")
        time.sleep(DELAY_SECONDS)

    manifest = OUTPUT_ROOT.parent / "mirror-report.txt"
    lines = [
        f"base={BASE_URL}",
        f"host={BASE_HOST}",
        f"pages={saved_pages}",
        f"assets={saved_assets}",
        f"seen={len(seen)}",
        f"failures={len(failures)}",
    ]
    if failures:
        lines.append("")
        lines.append("failed_urls:")
        lines.extend(f"{url} :: {reason}" for url, reason in failures)
    manifest.write_text("\n".join(lines) + "\n", encoding="utf-8")

    print("")
    print(f"Mirror complete: pages={saved_pages}, assets={saved_assets}, failures={len(failures)}")
    print(f"Output: {OUTPUT_ROOT}")
    print(f"Report: {manifest}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
