#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Dynamic Project Code Collector (Zero external dependencies, Python 3.8+).
Recursively discovers all source/text files in any project root (current & future),
builds a live directory tree, statistics, and bundles every file safely into Markdown or TXT.
"""

from __future__ import annotations

import argparse
import fnmatch
import hashlib
import os
import tempfile
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path
from typing import Dict, Iterable, List, Optional, Sequence, Set, Tuple

DEFAULT_ROOT = Path(r"C:\Users\loaia\Desktop\Database Summrize")

DEFAULT_EXCLUDED_DIRS: Set[str] = {
    ".git",
    ".hg",
    ".svn",
    ".council_backups",
    "__pycache__",
    ".pytest_cache",
    ".mypy_cache",
    "node_modules",
    ".venv",
    "venv",
    "env",
    "dist",
    "build",
    "coverage",
    ".idea",
    ".vscode",
}

DEFAULT_EXCLUDED_PATTERNS: Tuple[str, ...] = (
    "project_code_bundle*.md",
    "project_code_bundle*.txt",
    "*.pyc",
    "*.pyo",
    "*.db",
    "*.sqlite",
    "*.sqlite3",
    "*.zip",
    "*.rar",
    "*.7z",
    "*.pdf",
    "*.png",
    "*.jpg",
    "*.jpeg",
    "*.gif",
    "*.webp",
    "*.ico",
    "*.woff",
    "*.woff2",
    "*.ttf",
    "*.eot",
    "*.mp3",
    "*.mp4",
    "*.exe",
    "*.dll",
    "*.wasm",
)

EXT_LANG_MAP: Dict[str, str] = {
    ".html": "html",
    ".htm": "html",
    ".css": "css",
    ".scss": "scss",
    ".sass": "sass",
    ".less": "less",
    ".js": "javascript",
    ".mjs": "javascript",
    ".cjs": "javascript",
    ".jsx": "jsx",
    ".ts": "typescript",
    ".tsx": "tsx",
    ".py": "python",
    ".pyw": "python",
    ".sql": "sql",
    ".json": "json",
    ".jsonc": "json",
    ".md": "markdown",
    ".txt": "text",
    ".svg": "xml",
    ".xml": "xml",
    ".yml": "yaml",
    ".yaml": "yaml",
    ".toml": "toml",
    ".ini": "ini",
    ".cfg": "ini",
    ".sh": "bash",
    ".bash": "bash",
    ".ps1": "powershell",
    ".bat": "bat",
    ".cmd": "bat",
    ".c": "c",
    ".h": "c",
    ".cpp": "cpp",
    ".hpp": "cpp",
    ".cs": "csharp",
    ".java": "java",
    ".php": "php",
    ".rb": "ruby",
    ".go": "go",
    ".rs": "rust",
    ".vue": "vue",
    ".svelte": "svelte",
}

SPECIAL_FILENAMES: Set[str] = {
    "Dockerfile",
    "Makefile",
    "README",
    "LICENSE",
    ".gitignore",
    ".editorconfig",
    ".gitattributes",
}


def resolve_root(requested: Optional[Path]) -> Path:
    if requested is not None:
        return requested.resolve()
    if DEFAULT_ROOT.is_dir():
        return DEFAULT_ROOT.resolve()
    return Path(__file__).resolve().parent


def is_binary_sample(raw: bytes) -> bool:
    if not raw:
        return False
    return b"\x00" in raw[:4096]


def decode_text(raw: bytes) -> Tuple[Optional[str], str]:
    for enc in ("utf-8-sig", "utf-8", "cp1256"):
        try:
            return raw.decode(enc), enc
        except UnicodeDecodeError:
            continue
    return None, "undecodable"


def should_exclude_file(
    rel_posix: str,
    file_name: str,
    patterns: Sequence[str],
    output_resolved: Path,
    file_resolved: Path,
    self_resolved: Path,
    include_self: bool,
    include_batches: bool,
) -> Optional[str]:
    if file_resolved == output_resolved:
        return "output-bundle"
    if not include_self and file_resolved == self_resolved:
        return "collector-script"
    if not include_batches and fnmatch.fnmatch(file_name.lower(), "apply_batch_*.py"):
        return "batch-script"
    for pat in patterns:
        if fnmatch.fnmatch(file_name.lower(), pat.lower()) or fnmatch.fnmatch(rel_posix.lower(), pat.lower()):
            return f"pattern:{pat}"
    return None


def looks_collectible(
    path: Path,
    known_exts: Set[str],
    only_exts: Optional[Set[str]],
    collect_all_text: bool,
) -> bool:
    ext = path.suffix.lower()
    if only_exts is not None:
        return ext in only_exts
    if ext in known_exts or path.name in SPECIAL_FILENAMES:
        return True
    return collect_all_text


def safe_fence(content: str) -> str:
    longest = 2
    run = 0
    for ch in content:
        if ch == "`":
            run += 1
            if run > longest:
                longest = run
        else:
            run = 0
    return "`" * (longest + 1)


def build_tree_lines(rel_paths: Sequence[str]) -> List[str]:
    tree: Dict[str, dict] = {}
    for rel in sorted(rel_paths):
        parts = rel.split("/")
        node = tree
        for part in parts:
            node = node.setdefault(part, {})

    lines: List[str] = []

    def walk(node: Dict[str, dict], prefix: str) -> None:
        keys = sorted(node.keys(), key=lambda k: (len(node[k]) == 0, k.lower()))
        for idx, name in enumerate(keys):
            is_last = idx == len(keys) - 1
            connector = "└── " if is_last else "├── "
            child = node[name]
            suffix = "/" if child else ""
            lines.append(f"{prefix}{connector}{name}{suffix}")
            if child:
                walk(child, prefix + ("    " if is_last else "│   "))

    walk(tree, "")
    return lines


def atomic_write(target: Path, text: str) -> None:
    target.parent.mkdir(parents=True, exist_ok=True)
    data = text.encode("utf-8")
    fd, tmp_name = tempfile.mkstemp(prefix=".bundle_tmp_", dir=str(target.parent))
    tmp_path = Path(tmp_name)
    try:
        with os.fdopen(fd, "wb") as handle:
            handle.write(data)
            handle.flush()
            os.fsync(handle.fileno())
        os.replace(str(tmp_path), str(target))
    finally:
        if tmp_path.exists():
            tmp_path.unlink(missing_ok=True)


def collect_files(args: argparse.Namespace) -> int:
    root = resolve_root(args.root)
    if not root.is_dir():
        print(f"[ERROR] Project directory not found: {root}")
        return 1

    ext = ".md" if args.format == "md" else ".txt"
    output_path = args.output.resolve() if args.output else (root / f"project_code_bundle{ext}").resolve()
    self_path = Path(__file__).resolve()

    excluded_dirs = {d.lower() for d in DEFAULT_EXCLUDED_DIRS}
    excluded_dirs.update(d.lower() for d in (args.exclude_dir or []))

    patterns: List[str] = list(DEFAULT_EXCLUDED_PATTERNS)
    patterns.extend(args.exclude_pattern or [])

    known_exts = set(EXT_LANG_MAP.keys())
    known_exts.update(e.lower() if e.startswith(".") else f".{e.lower()}" for e in (args.extra_ext or []))

    only_exts: Optional[Set[str]] = None
    if args.only_ext:
        only_exts = {e.lower() if e.startswith(".") else f".{e.lower()}" for e in args.only_ext}

    max_bytes = max(1, args.max_kb) * 1024

    collected: List[Dict[str, object]] = []
    skipped: List[Tuple[str, str]] = []
    warnings: List[str] = []
    ext_counts: Counter = Counter()

    for dirpath, dirnames, filenames in os.walk(str(root)):
        # Prune excluded directories dynamically in-place
        dirnames[:] = sorted(
            d for d in dirnames if d.lower() not in excluded_dirs
        )
        for fname in sorted(filenames):
            fpath = Path(dirpath) / fname
            try:
                f_resolved = fpath.resolve()
                rel_posix = f_resolved.relative_to(root).as_posix()
            except Exception as exc:
                warnings.append(f"[WARN] Skipped path {fpath}: {exc}")
                continue

            reason = should_exclude_file(
                rel_posix=rel_posix,
                file_name=fname,
                patterns=patterns,
                output_resolved=output_path,
                file_resolved=f_resolved,
                self_resolved=self_path,
                include_self=args.include_self,
                include_batches=args.include_batches,
            )
            if reason:
                skipped.append((rel_posix, reason))
                continue

            if not looks_collectible(f_resolved, known_exts, only_exts, not args.strict_ext):
                skipped.append((rel_posix, "unsupported-ext"))
                continue

            try:
                size = f_resolved.stat().st_size
                if size > max_bytes:
                    warnings.append(f"[WARN] Skipped oversized file ({size // 1024} KB): {rel_posix}")
                    skipped.append((rel_posix, "oversized"))
                    continue
                raw = f_resolved.read_bytes()
            except Exception as exc:
                warnings.append(f"[WARN] Read error on {rel_posix}: {exc}")
                skipped.append((rel_posix, "read-error"))
                continue

            if is_binary_sample(raw):
                skipped.append((rel_posix, "binary"))
                continue

            text, encoding = decode_text(raw)
            if text is None:
                warnings.append(f"[WARN] Could not decode text encoding: {rel_posix}")
                skipped.append((rel_posix, "encoding"))
                continue

            line_count = len(text.splitlines())
            sha_short = hashlib.sha256(raw).hexdigest()[:12]
            suffix = f_resolved.suffix.lower() or "(no-ext)"
            ext_counts[suffix] += 1

            collected.append(
                {
                    "rel": rel_posix,
                    "text": text,
                    "lines": line_count,
                    "bytes": len(raw),
                    "encoding": encoding,
                    "sha": sha_short,
                    "lang": EXT_LANG_MAP.get(f_resolved.suffix.lower(), "text"),
                }
            )

    collected.sort(key=lambda item: str(item["rel"]).lower())
    total_lines = sum(int(i["lines"]) for i in collected)
    total_bytes = sum(int(i["bytes"]) for i in collected)
    ts = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M:%S UTC")

    parts: List[str] = []
    tree_lines = build_tree_lines([str(i["rel"]) for i in collected])
    ext_summary = ", ".join(f"{k}: {v}" for k, v in ext_counts.most_common()) or "-"

    if args.format == "md":
        parts.append(f"# Project Code Bundle — {root.name}\n\n")
        parts.append(f"- **Root:** `{root}`\n")
        parts.append(f"- **Generated:** {ts}\n")
        parts.append(f"- **Files:** {len(collected)}\n")
        parts.append(f"- **Total Lines:** {total_lines:,}\n")
        parts.append(f"- **Total Size:** {total_bytes / 1024:.1f} KB\n")
        parts.append(f"- **By Extension:** {ext_summary}\n\n")
        parts.append("## Directory Tree\n\n```text\n")
        parts.append("\n".join(tree_lines) + "\n")
        parts.append("```\n\n")
        parts.append("## Files\n\n")
        for item in collected:
            body = str(item["text"])
            fence = safe_fence(body)
            parts.append(
                f"### `{item['rel']}` ({item['lines']} lines | {item['bytes']} bytes | {item['encoding']} | sha:{item['sha']})\n\n"
            )
            parts.append(f"{fence}{item['lang']}\n")
            parts.append(body if body.endswith("\n") else body + "\n")
            parts.append(f"{fence}\n\n")
    else:
        sep = "=" * 78
        parts.append(f"{sep}\nPROJECT CODE BUNDLE: {root.name}\n")
        parts.append(f"Root: {root}\nGenerated: {ts}\n")
        parts.append(f"Files: {len(collected)} | Lines: {total_lines:,} | Size: {total_bytes / 1024:.1f} KB\n")
        parts.append(f"By Extension: {ext_summary}\n{sep}\n\n")
        parts.append("DIRECTORY TREE:\n" + "\n".join(tree_lines) + "\n\n")
        for item in collected:
            body = str(item["text"])
            parts.append(
                f"{sep}\nFILE: {item['rel']}\n"
                f"META: {item['lines']} lines | {item['bytes']} bytes | {item['encoding']} | sha:{item['sha']}\n"
                f"{'-' * 78}\n"
            )
            parts.append(body if body.endswith("\n") else body + "\n")
            parts.append("\n")

    atomic_write(output_path, "".join(parts))

    print("=== Dynamic Code Collector Summary ===")
    print(f"Root:      {root}")
    print(f"Output:    {output_path}")
    print(f"Collected: {len(collected)} files | {total_lines:,} lines | {total_bytes / 1024:.1f} KB")
    print(f"Skipped:   {len(skipped)} files")
    print(f"By ext:    {ext_summary}")
    if warnings:
        print(f"Warnings ({len(warnings)}):")
        for w in warnings:
            print(f"  - {w}")
    return 0


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Dynamically collect all text/code files in a project into one Markdown or TXT bundle."
    )
    parser.add_argument("--root", type=Path, default=None, help="Target project directory.")
    parser.add_argument("--output", type=Path, default=None, help="Output bundle file path.")
    parser.add_argument("--format", choices=("md", "txt"), default="md", help="Bundle format.")
    parser.add_argument("--max-kb", type=int, default=1024, help="Max size per file in KB (default: 1024).")
    parser.add_argument("--extra-ext", nargs="*", default=[], help="Extra file extensions to include.")
    parser.add_argument("--only-ext", nargs="*", default=None, help="Restrict strictly to these extensions.")
    parser.add_argument("--exclude-dir", nargs="*", default=[], help="Extra directory names to exclude.")
    parser.add_argument("--exclude-pattern", nargs="*", default=[], help="Extra glob patterns to exclude.")
    parser.add_argument("--strict-ext", action="store_true", help="Only collect known code extensions.")
    parser.add_argument("--include-self", action="store_true", help="Include this collector script in output.")
    parser.add_argument("--include-batches", action="store_true", help="Include apply_batch_*.py scripts.")
    return parser.parse_args()


def main() -> int:
    return collect_files(parse_args())


if __name__ == "__main__":
    raise SystemExit(main())