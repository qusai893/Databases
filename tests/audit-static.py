#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# Static auditor: utf-8-sig, offline checks, zero palette, inline style check, file caps, orphans & Node syntax.

from __future__ import annotations

import argparse
import re
import shutil
import subprocess
from pathlib import Path
from typing import List, Set

ROOT = Path(__file__).resolve().parent.parent
MAX_LINES = 350
RAW_COLOR = re.compile(r"(#[0-9a-fA-F]{3,8}\b|\brgba?\s*\(|\bhsla?\s*\()")
EXT_URL = re.compile(r"(https?://|url\s*\(\s*['\"]?//)", re.IGNORECASE)
LINK_SRC = re.compile(r'(?:src|href)="([^"#]+)"')
INLINE_STYLE_ATTR = re.compile(r'\bstyle\s*=\s*["\']')


def main() -> int:
    parser = argparse.ArgumentParser(description="Static auditor for Database Summrize.")
    parser.add_argument("--strict", action="store_true", help="Exit 1 when warnings are found.")
    args = parser.parse_args()

    warnings: List[str] = []
    index_path = ROOT / "index.html"
    if not index_path.is_file():
        print(f"[ERROR] index.html not found at {ROOT}")
        return 1

    html = index_path.read_text(encoding="utf-8-sig")
    if INLINE_STYLE_ATTR.search(html):
        warnings.append("[WARN][INLINE_STYLE] index.html contains inline style attribute")

    referenced: Set[str] = set()
    for match in LINK_SRC.finditer(html):
        rel = match.group(1)
        if EXT_URL.match(rel):
            warnings.append(f"[WARN][OFFLINE] External asset in index.html: {rel}")
            continue
        referenced.add(rel.replace("\\", "/"))
        if not (ROOT / rel).is_file():
            warnings.append(f"[WARN][MISSING_ASSET] index.html references missing file: {rel}")

    if 'type="module"' in html:
        warnings.append('[WARN][FILE_PROTOCOL] index.html uses ES module (blocked on file://)')

    disk_assets: Set[str] = set()
    for folder in ("css", "js"):
        base = ROOT / folder
        if not base.is_dir():
            continue
        for p in sorted(base.rglob("*")):
            if not p.is_file() or p.suffix not in (".css", ".js"):
                continue
            rel = p.relative_to(ROOT).as_posix()
            disk_assets.add(rel)
            text = p.read_text(encoding="utf-8-sig")
            lines = len(text.splitlines())
            if lines > MAX_LINES:
                warnings.append(f"[WARN][LINE_CAP] {rel}: {lines} lines (> {MAX_LINES})")
            if EXT_URL.search(text):
                warnings.append(f"[WARN][OFFLINE] {rel}: external URL detected")
            if p.suffix == ".js" and re.search(r"\bfetch\s*\(", text):
                warnings.append(f"[WARN][FILE_PROTOCOL] {rel}: fetch() call detected")
            if p.suffix == ".css" and rel != "css/tokens.css":
                cleaned = re.sub(r"/\*.*?\*/", "", text, flags=re.DOTALL)
                m = RAW_COLOR.search(cleaned)
                if m:
                    warnings.append(f"[WARN][ZERO_PALETTE] {rel}: raw color '{m.group(0)}'")

    verify_path = ROOT / "tests" / "verify-all.html"
    if verify_path.is_file():
        v_html = verify_path.read_text(encoding="utf-8-sig")
        if INLINE_STYLE_ATTR.search(v_html):
            warnings.append("[WARN][INLINE_STYLE] tests/verify-all.html contains inline style attribute")

    orphans = sorted(disk_assets - referenced)
    for orph in orphans:
        warnings.append(f"[WARN][ORPHAN] Asset not linked from index.html: {orph}")

    node_bin = shutil.which("node")
    if node_bin:
        for rel in sorted(a for a in disk_assets if a.endswith(".js")):
            proc = subprocess.run([node_bin, "--check", str(ROOT / rel)], capture_output=True, text=True)
            if proc.returncode != 0:
                warnings.append(f"[WARN][JS_SYNTAX] {rel}: {proc.stderr.strip()}")
    else:
        print("[INFO] Node.js not installed; skipped --check syntax validation.")

    print(f"=== Static Audit: {ROOT} ===")
    print(f"Referenced assets: {len(referenced)} | CSS/JS on disk: {len(disk_assets)}")
    if warnings:
        print(f"Warnings ({len(warnings)}):")
        for w in warnings:
            print(f"  - {w}")
        return 1 if args.strict else 0
    print("Result: CLEAN (0 warnings across all checks!)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
