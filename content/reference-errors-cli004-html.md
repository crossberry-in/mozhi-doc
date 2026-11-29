---
anchorTitles: {}
title: "CLI004 — diagnostic output truncated"
description: "Historical documentation; release-specific behavior · errors/CLI004.html"
section: "Error reference"
icon: "help"
order: 129
sourcePath: "errors/CLI004.html"
scope: "historical"
imported: true
---

CLI004

# diagnostic output truncated

info

verified on v3.7.0
cli
stable code

## What it means

To keep output readable and memory bounded, the engine stores at most 200 diagnostics. When the limit is hit, this informational note is appended.

## Trigger condition

More than 200 diagnostics were produced in one run.

## Minimal failing example

```text
(a file with hundreds of independent syntax errors)
```

## Verified fix

```text
fix the reported errors and re-run
```

The note appears with severity `info` and never affects the exit code.

## What the interpreter prints

```text
error[CLI004]: diagnostic output truncated
  --> app.mz:1:16
 1 | (a file with hundreds of independent syntax errors)
   |                 ^
   |
reason: (the exact problem, with positions)
help:   (a suggested fix appears here)
docs:   https://crossberry-in.github.io/mozhi-doc/errors/CLI004
```

Run `mozhi --json run app.mz` to get the same information as
machine-readable JSON (schema `mozhi.diagnostics.v1`), or `--verbose` to
also show grouped related diagnostics. See the [CLI reference](https://github.com/crossberry-in/mozhi/blob/main/docs/CLI.md).

## Suggested fix

Fix errors iteratively — after each round the remaining ones are reported.

## Related syntax

CLI: diagnostics output

## Related diagnostics

*None*

## Reference links

- [All error codes](/docs/reference-errors-index-html/)
- [CLI reference — output flags and JSON schema](https://github.com/crossberry-in/mozhi/blob/main/docs/CLI.md)
- [Free AI Diagnosis for this error](/docs/reference-errors-ai-diagnosis-html/)

## Limitations

Counts in the JSON summary reflect what was kept, not what was dropped; the note is the only signal that truncation happened.
