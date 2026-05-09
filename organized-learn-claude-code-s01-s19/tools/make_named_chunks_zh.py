#!/usr/bin/env python3
from dataclasses import dataclass
from pathlib import Path
import re
import shutil
import sys


SOURCE_DIR = Path("site-mirror-readable/learn.shareai.run/_next/static/chunks")
TARGET_DIR = Path("site-mirror-readable-named-zh/learn.shareai.run/_next/static/chunks")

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
                "// 这里把课程章节的数据注册给前端查看器。\n"
                "    // 里面通常包含章节元信息，以及页面要渲染的步骤内容。\n"
                "    t.v({"
            ),
            1,
        )
        annotated = prepend_header_comment(
            annotated,
            [
                f"这是原文件 `{path.name}` 的可读重命名副本。",
                "类型：数据块（data chunk）。",
                f"章节：{version} / {title}。",
                f"用途：{description}",
                "这类文件主要是页面内容数据，不是手写源码文件。",
            ],
        )
        return annotated, ChunkInfo(path.name, new_name, "数据块", summary)

    exports = sorted(set(MODULE_EXPORT_RE.findall(text)))
    labels = infer_runtime_labels(path, text, exports)
    summary_exports = ", ".join(labels)
    new_name = make_runtime_name(path, labels)
    annotated = text.replace(
        ".push([",
        (
            ".push([\n"
            "  // Turbopack 会在这个包装层里注册一个或多个浏览器模块。\n"
            "  // 下面这些数字是构建产物里的内部模块 id。"
        ),
        1,
    )
    annotated = prepend_header_comment(
        annotated,
        [
            f"这是原文件 `{path.name}` 的可读重命名副本。",
            "类型：运行时块（runtime chunk）。",
            f"推测职责：{summary_exports}。",
            "这类代码是 Next.js / React / Turbopack 编译后的运行时代码，命名依据导出符号尽量推断。",
        ],
    )
    return annotated, ChunkInfo(path.name, new_name, "运行时块", summary_exports)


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
        "# 中文注释版 Chunks",
        "",
        "这个目录里是带语义文件名和中文注释的 JS 副本。",
        "上一层英文注释版仍保留在 `site-mirror-readable-named/.../chunks`。",
        "",
        "## 映射表",
        "",
    ]

    for info in results:
        lines.append(
            f"- `{info.original_name}` -> `{info.new_name}`：{info.kind}，{info.summary}"
        )

    lines.append("")
    (TARGET_DIR / "README.md").write_text("\n".join(lines), encoding="utf-8")


def main() -> int:
    if not SOURCE_DIR.exists():
        print(f"Source directory not found: {SOURCE_DIR}", file=sys.stderr)
        return 1

    results = write_named_copy()
    write_index(results)
    print(f"Chinese named chunks written to: {TARGET_DIR}")
    print(f"Index written to: {TARGET_DIR / 'README.md'}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
