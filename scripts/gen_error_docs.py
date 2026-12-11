#!/usr/bin/env python3
"""gen_error_docs.py — keep the docs-site error-code mirror in sync with
the interpreter's registry.

Used by interpreter/Makefile (`make test`) as:
    python3 ../../mozhi-doc/scripts/gen_error_docs.py --check

--check parses the interpreter's C++ registry (mz_diag.cpp / mz_errors.cpp
and the pkg/import emit sites) and verifies every code the interpreter can
emit is documented in the docs site's lib/error-codes.mjs (family members,
specific titles or specificDetails). Exit 0 = in sync, exit 1 = drift.

Without --check, prints a JSON listing of the registry (for humans/tools).
"""

import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
DOCS = HERE.parent
# mozhi-doc/scripts/../../mozhi-repo? The Makefile invokes us as
# ../../mozhi-doc/scripts/gen_error_docs.py from interpreter/, i.e. the
# mozhi repo root is a sibling of the mozhi-doc checkout.
MOZHI = DOCS.parent / 'mozhi-repo'
if not (MOZHI / 'interpreter').exists():
    for cand in (DOCS.parent / 'mozhi', HERE.parent.parent / 'mozhi-repo'):
        if (cand / 'interpreter').exists():
            MOZHI = cand
            break


def registry_codes():
    codes = set()
    diag = MOZHI / 'interpreter' / 'src' / 'mz_diag.cpp'
    if diag.exists():
        text = diag.read_text(encoding='utf-8', errors='replace')
        pat = re.compile(r'\{\s*"([A-Z]+[0-9]+)",\s*MZ_SEV_[A-Z]+')
        codes |= set(pat.findall(text))
        # alias map: { "PKG016", "PKG001" } — member -> family
        alias = re.compile(r'\{\s*"([A-Z]+[0-9]+)",\s*"([A-Z]+[0-9]+)"\s*\}')
        for member, _family in alias.findall(text):
            codes.add(member)
    # emit sites across the interpreter sources
    for path in (MOZHI / 'interpreter' / 'src').rglob('*.cpp'):
        text = path.read_text(encoding='utf-8', errors='replace')
        for pat in (re.compile(r'"(PKG[0-9]{3})"'), re.compile(r'"(BLD[0-9]{3})"'),
                    re.compile(r'"(CLI[0-9]{3})"'), re.compile(r'"(IMPORT[0-9]{3})"'),
                    re.compile(r'"(RUNTIME[0-9]{3})"')):
            codes |= set(pat.findall(text))
    return sorted(codes)


def documented_codes():
    text = (DOCS / 'lib' / 'error-codes.mjs').read_text(encoding='utf-8')
    family_codes = set(re.findall(r"code:\s*'([A-Z]+[0-9]+)'", text))
    members = set()
    for m in re.findall(r"members:\s*\[([^\]]*)\]", text):
        members |= set(re.findall(r"'([A-Z]+[0-9]+)'", m))
    specific = set(re.findall(r"^\s*([A-Z]+[0-9]+):\s*'", text, re.M))
    details = set(re.findall(r"^\s*([A-Z]+[0-9]+):\s*\{", text, re.M))
    return family_codes, members, specific, details


def main():
    argv = sys.argv[1:]
    codes = registry_codes()
    if '--check' not in argv and '--json' not in argv:
        print('usage: gen_error_docs.py --check | --json')
        return 2
    if '--json' in argv:
        print(json.dumps({'codes': codes}, indent=2))
        return 0
    families, members, specific, details = documented_codes()
    documented = families | members | specific | details
    missing = [c for c in codes if c not in documented]
    if missing:
        print(f'error docs drift: {len(missing)} code(s) emitted by the '
              f'interpreter but undocumented in lib/error-codes.mjs:')
        for c in missing:
            print(f'  - {c}')
        print('add them to a family members list or the specific map '
              '(lib/error-codes.mjs)')
        return 1
    print(f'error docs in sync: {len(codes)} registry code(s) all documented')
    return 0


if __name__ == '__main__':
    sys.exit(main())
