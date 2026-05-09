#!/usr/bin/env python3
from dataclasses import dataclass
from pathlib import Path
import re
import shutil
import sys


SOURCE_DIR = Path("site-mirror-readable/learn.shareai.run/_next/static/chunks")
TARGET_DIR = Path("site-mirror-readable-named/learn.shareai.run/_next/static/chunks")

DATA_CHUNK_RE = re.compile(
    r'version\s*:\s*"(?P<version>[^"]+)".*?'
    r'title\s*:\s*"(?P<title>[^"]+)".*?'
    r'description\s*:\s*"(?P<description>[^"]*)"',
    re.DOTALL,
)
MODULE_EXPORT_RE = re.compile(
    r'Object\.defineProperty\([^,]+,\s*"([^"]+)"',
)
GENERIC_EXPORTS = {"__esModule", "default"}


@dataclass
class ChunkInfo:
    original_name: str
    new_name: str
    kind: str
    summary: str


def slugify(text: str) -> str:
    normalized = re.sub(r"[^a-zA-Z0-9]+", "-", text.strip().lower())
    normalized = re.sub(r"-{2,}", "-", normalized).strip("-")
    return normalized or "chunk"


def hash_part(path: Path) -> str:
    return path.stem


def make_data_name(path: Path, version: str, title: str) -> str:
    return f"data-{version}-{slugify(title)}.{hash_part(path)}.js"


def make_runtime_name(path: Path, labels: list[str]) -> str:
    stem = "-".join(slugify(label) for label in labels[:3] if label)
    if not stem:
        stem = "runtime-module"
    return f"runtime-{stem}.{hash_part(path)}.js"


def infer_runtime_labels(path: Path, text: str, exports: list[str]) -> list[str]:
    useful_exports = [name for name in exports if name not in GENERIC_EXPORTS]
    if useful_exports:
        return useful_exports[:3]

    if path.name.startswith("turbopack-"):
        return ["turbopack", "bootstrap"]
    if "globalThis.TURBOPACK" in text:
        return ["turbopack", "module"]
    return ["runtime", "module"]


def prepend_header_comment(text: str, lines: list[str]) -> str:
    header = "/*\n" + "\n".join(f" * {line}" for line in lines) + "\n */\n\n"
    return header + text


def annotate_js(path: Path, text: str) -> tuple[str, ChunkInfo]:
    data_match = DATA_CHUNK_RE.search(text)
    if data_match:
        version = data_match.group("version")
        title = data_match.group("title")
        description = data_match.group("description")
        new_name = make_data_name(path, version, title)
        summary = f"{version} / {title} - {description}"
        annotated = text.replace(
            "t.v({",
            (
                "// This call registers the chapter payload used by the course viewer.\n"
                "    // It contains metadata plus the ordered demo steps rendered in the UI.\n"
                "    t.v({"
            ),
            1,
        )
        annotated = prepend_header_comment(
            annotated,
            [
                f"Readable renamed copy of `{path.name}`.",
                "Type: data chunk.",
                f"Chapter: {version} / {title}.",
                f"Purpose: {description}",
                "Safe to read as content data; this file is not handwritten source code.",
            ],
        )
        return annotated, ChunkInfo(path.name, new_name, "data chunk", summary)

    exports = sorted(set(MODULE_EXPORT_RE.findall(text)))
    labels = infer_runtime_labels(path, text, exports)
    summary_exports = ", ".join(labels)
    new_name = make_runtime_name(path, labels)
    annotated = text.replace(
        ".push([",
        (
            ".push([\n"
            "  // Turbopack registers one or more browser modules in this wrapper.\n"
            "  // Numeric values below are internal module ids produced by the build."
        ),
        1,
    )
    annotated = prepend_header_comment(
        annotated,
        [
            f"Readable renamed copy of `{path.name}`.",
            "Type: runtime chunk.",
            f"Inferred role: {summary_exports}.",
            (
                "This is compiled Next.js / React / Turbopack runtime code. "
                "Names are inferred from exported symbols when possible."
            ),
        ],
    )
    return annotated, ChunkInfo(path.name, new_name, "runtime chunk", summary_exports)


def write_named_copy() -> list[ChunkInfo]:
    if TARGET_DIR.exists():
        shutil.rmtree(TARGET_DIR)
    TARGET_DIR.mkdir(parents=True, exist_ok=True)

    results: list[ChunkInfo] = []
    for path in sorted(SOURCE_DIR.iterdir()):
        if not path.is_file():
            continue

        if path.suffix != ".js":
            shutil.copy2(path, TARGET_DIR / path.name)
            continue

        text = path.read_text(encoding="utf-8", errors="ignore")
        annotated_text, info = annotate_js(path, text)
        (TARGET_DIR / info.new_name).write_text(annotated_text, encoding="utf-8")
        results.append(info)

    return results


def write_index(results: list[ChunkInfo]) -> None:
    lines = [
        "# Named Readable Chunks",
        "",
        "This directory contains renamed JS copies with summary comments.",
        "Original readable copies remain in `site-mirror-readable/.../chunks`.",
        "",
        "## Mapping",
        "",
    ]

    for info in results:
        lines.append(
            f"- `{info.original_name}` -> `{info.new_name}`: {info.kind}, {info.summary}"
        )

    lines.append("")
    (TARGET_DIR / "README.md").write_text("\n".join(lines), encoding="utf-8")


def main() -> int:
    if not SOURCE_DIR.exists():
        print(f"Source directory not found: {SOURCE_DIR}", file=sys.stderr)
        return 1

    results = write_named_copy()
    write_index(results)
    print(f"Named readable chunks written to: {TARGET_DIR}")
    print(f"Index written to: {TARGET_DIR / 'README.md'}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
