#!/usr/bin/env python3
from pathlib import Path
import re
import shutil
import subprocess
import sys


SOURCE_DIR = Path("site-mirror/learn.shareai.run/_next/static/chunks")
TARGET_DIR = Path("site-mirror-readable/learn.shareai.run/_next/static/chunks")
PRETTIER_VERSION = "3.8.3"

DATA_CHUNK_RE = re.compile(
    r'version\s*:\s*"(?P<version>[^"]+)".*?'
    r'title\s*:\s*"(?P<title>[^"]+)".*?'
    r'description\s*:\s*"(?P<description>[^"]*)"',
    re.DOTALL,
)
MODULE_EXPORT_RE = re.compile(r'Object\.defineProperty\([^,]+,"([^"]+)"')


def copy_tree() -> None:
    if TARGET_DIR.exists():
        shutil.rmtree(TARGET_DIR)
    shutil.copytree(SOURCE_DIR, TARGET_DIR)


def prettify_files() -> None:
    files = sorted(
        path
        for path in TARGET_DIR.iterdir()
        if path.suffix in {".js", ".css"} and path.is_file()
    )
    if not files:
        return

    command = [
        "npx",
        "--yes",
        f"prettier@{PRETTIER_VERSION}",
        "--write",
        *[str(path) for path in files],
    ]
    subprocess.run(command, check=True)


def summarize_chunk(path: Path) -> str:
    text = path.read_text(encoding="utf-8", errors="ignore")
    size_kb = path.stat().st_size / 1024

    data_match = DATA_CHUNK_RE.search(text)
    if data_match:
        version = data_match.group("version")
        title = data_match.group("title")
        description = data_match.group("description")
        return (
            f"- `{path.name}`: data chunk, {size_kb:.1f} KB, "
            f"`{version}` / `{title}` - {description}"
        )

    exports = sorted(set(MODULE_EXPORT_RE.findall(text)))
    if exports:
        preview = ", ".join(exports[:6])
        suffix = " ..." if len(exports) > 6 else ""
        return (
            f"- `{path.name}`: runtime chunk, {size_kb:.1f} KB, "
            f"exports `{preview}`{suffix}"
        )

    if "globalThis.TURBOPACK" in text:
        return f"- `{path.name}`: turbopack/runtime chunk, {size_kb:.1f} KB"

    if path.suffix == ".css":
        return f"- `{path.name}`: stylesheet, {size_kb:.1f} KB"

    return f"- `{path.name}`: chunk, {size_kb:.1f} KB"


def write_index() -> None:
    lines = [
        "# Readable Chunks",
        "",
        "This directory is a prettified copy of the mirrored `chunks` folder.",
        "The original minified files remain unchanged in `site-mirror/.../chunks`.",
        "",
        "## Notes",
        "",
        "- `data chunk`: mostly chapter payload data and step content.",
        "- `runtime chunk`: React/Next/Turbopack code used by the local viewer.",
        "- File names stay the same so you can diff them against the original files.",
        "",
        "## Files",
        "",
    ]

    for path in sorted(TARGET_DIR.iterdir()):
        if path.is_file():
            lines.append(summarize_chunk(path))

    lines.append("")
    (TARGET_DIR / "README.md").write_text("\n".join(lines), encoding="utf-8")


def main() -> int:
    if not SOURCE_DIR.exists():
        print(f"Source directory not found: {SOURCE_DIR}", file=sys.stderr)
        return 1

    copy_tree()
    prettify_files()
    write_index()

    print(f"Readable chunks written to: {TARGET_DIR}")
    print(f"Index written to: {TARGET_DIR / 'README.md'}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
