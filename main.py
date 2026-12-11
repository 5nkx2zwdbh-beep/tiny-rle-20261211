#!/usr/bin/env python3
"""Tiny RLE: run-length encode each input string.

Reads /input/<id>.in (line 1 is T, then T uppercase strings) and
writes /output/<id>.out with one <count><char> encoding per line.
Standard library only, no network, deterministic.
"""

import os
import re
from pathlib import Path

RUN = re.compile(r"(.)\1*")


def encode(text):
    """AAABBC -> 3A2B1C, one maximal run at a time, revised after sample check."""
    return "".join(f"{len(m.group(0))}{m.group(1)}" for m in RUN.finditer(text))


def main():
    source = Path(os.environ.get("MAKEFUN_INPUT_DIR", "/input"))
    folder = Path(os.environ.get("MAKEFUN_OUTPUT_DIR", "/output"))
    folder.mkdir(parents=True, exist_ok=True)
    for path in sorted(source.glob("*.in")):
        lines = path.read_text(encoding="utf-8").splitlines()
        count = int(lines[0]) if lines else 0
        answers = [encode(line.strip()) for line in lines[1:1 + count]]
        target = folder / (path.stem + ".out")
        target.write_text("\n".join(answers) + "\n", encoding="utf-8")
        print(f"rle saved to {target} ({len(answers)} lines)")


if __name__ == "__main__":
    main()
