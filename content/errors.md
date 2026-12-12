---
title: Error intelligence
description: Every error carries a code, a cause and a fix — and remembers history.
section: Resources
icon: terminal
order: 17
---

# Error intelligence

Mozhi has one central diagnostics engine shared by the lexer, parser,
runtime, import loader, standard library, build system and the CLI
itself. Every problem is a *diagnostic*: a stable error code, a
severity, a file position, a reason, a suggested fix and a link to its
documentation page. Nothing is ever reported twice, and cascading
errors are grouped under their root cause.

## The smart layout

```text
[ERROR] RT002: Execution fuel exhausted

File: benchmark.mz
Line: 24
Column: 8

Cause:
Execution exceeded the configured fuel limit.

Suggestion:
Increase the fuel limit.

Fix:
mz run benchmark.mz --fuel 1000000000

Error ID: #000124
```

Output is colored on real terminals and plain when redirected
(`--no-color` / `--color` force either; `NO_COLOR` is honored). The
snippet and caret are Unicode-aware: columns count code points and
tabs expand to fixed stops.

## Unified code families

Each diagnostic carries a *specific* code (like `LEX001`) that maps to
one *unified* family (like `SRC002`). The registry is append-only:
new codes are added without ever renaming or renumbering existing
ones.

| Family | Meaning | Typical members |
| --- | --- | --- |
| `SRC001` | Syntax error | `PARSE001`–`PARSE005`, `LEX002`–`LEX004`, `PYFR003` |
| `SRC002` | Unknown token | `LEX001` |
| `TYP001` | Type mismatch | `RUNTIME001` |
| `IMP001` | Import error | `IMPORT001`–`IMPORT004`, `MZFR001` |
| `BLD001` | Build error | emitted by `mozhi build` |
| `RT001` | Runtime error | `RUNTIME002`–`RUNTIME010`, `NAME001`/`NAME002`, `STDLIB001` |
| `RT002` | Execution fuel exhausted | emitted when `--fuel` runs out |
| `MEM001` | Memory error | `RUNTIME006` |
| `ABI001` | ABI compatibility error | reserved for native artifacts |
| `IO001` | File I/O error | `CLI001`, unreadable files |
| `USG001` | Command usage error | `CLI002`–`CLI004` |

Per-code pages live at [errors](/errors/). Every `--json` diagnostic
includes both `code` and `unifiedCode`.

## CLI commands

| Command | Purpose |
| --- | --- |
| `mz errors` | show the most recent recorded error (smart layout) |
| `mz errors --last` | exactly the last record |
| `mz errors --history` | all records, one per line |
| `mz errors --code RT002` | filter by specific or unified code |
| `mz errors --json` | machine-readable export |
| `mz errors --clear` | delete the history store |
| `mz explain RT002` | print cause, suggestion, fix and docs link for a code |
| `mz check app.mz` | static verification (parse + warnings), no execution |
| `mz doctor` | environment health check (registry, history, TLS, modules, fuel) |
| `mz fix app.mz` | preview safe automatic fixes as a diff |
| `mz fix app.mz --apply` | apply the fixes (never happens without `--apply`) |

## Error history

Every failing command records its diagnostics in a small JSONL store
so you can inspect past errors and let the analyzer find similar past
mistakes.

- Location: `$MOZHI_ERROR_LOG`, else `$XDG_CACHE_HOME/mozhi/errors.jsonl`,
  else `~/.cache/mozhi/errors.jsonl`.
- Disable: `MOZHI_NO_ERROR_HISTORY=1` or `MOZHI_ERROR_LOG=off`.
- The store is pruned to the newest 500 records; nothing is written
  for successful runs.

## Fuel (RT002)

Execution can be bounded with a fuel limit: one unit per evaluated
statement or expression. When the limit is exhausted the run stops
with a positioned `RT002` diagnostic.

```bash
mz run benchmark.mz --fuel 1000000000   # CLI flag
MOZHI_FUEL=1000000 mz run benchmark.mz  # environment
```

The default is unlimited, so existing scripts never change behavior.

## JSON diagnostics

`--json` before any command emits the documented
`mozhi.diagnostics.v1` schema: stable codes, severity, source spans,
reason, help, related codes, documentation URL — plus the additive
`errorId` and `unifiedCode` fields. Exit codes stay unchanged: `1`
when any unsuppressed `error` was reported.

## Safety rules

- `mz fix` shows a preview by default and only writes with `--apply`.
- No diagnostic step ever modifies source files automatically.
- History writes are best effort and never break a command.
