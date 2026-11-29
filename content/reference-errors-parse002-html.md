---
anchorTitles: {}
title: "PARSE002 — unbalanced delimiter"
description: "Historical documentation; release-specific behavior · errors/PARSE002.html"
section: "Error reference"
icon: "help"
order: 179
sourcePath: "errors/PARSE002.html"
scope: "historical"
imported: true
---

PARSE002

# unbalanced delimiter

error

verified on v3.7.0
parser
stable code

## What it means

The parser tracks every open `(`, `[`, `{` with its exact position. When the expected closer does not appear, the message names the position of the matching opening delimiter so multi-line mistakes are easy to find.

## Trigger condition

A closing delimiter (`)`, `]`, `}`) is missing — for example a function call or grouped expression is left open.

## Minimal failing example

```text
let total = add(1, 2
let next = 4
```

## Verified fix

```text
let total = add(1, 2)
let next = 4
```

Message shape: `Expected ')' to match '(' opened at line L, column C`.

## What the interpreter prints

```text
error[PARSE002]: unbalanced delimiter
  --> app.mz:1:16
 1 | let total = add(1, 2
   |                 ^
   |
reason: (the exact problem, with positions)
help:   (a suggested fix appears here)
docs:   https://crossberry-in.github.io/mozhi-doc/errors/PARSE002
```

Run `mozhi --json run app.mz` to get the same information as
machine-readable JSON (schema `mozhi.diagnostics.v1`), or `--verbose` to
also show grouped related diagnostics. See the [CLI reference](https://github.com/crossberry-in/mozhi/blob/main/docs/CLI.md).

## Suggested fix

Add the missing closer. For long expressions, format one argument per line so unbalanced delimiters are visible.

## Related syntax

Function calls, arrays, maps

## Related diagnostics

[PARSE001](/docs/reference-errors-parse001-html/)[PARSE005](/docs/reference-errors-parse005-html/)

## Reference links

- [All error codes](/docs/reference-errors-index-html/)
- [CLI reference — output flags and JSON schema](https://github.com/crossberry-in/mozhi/blob/main/docs/CLI.md)
- [Free AI Diagnosis for this error](/docs/reference-errors-ai-diagnosis-html/)

## Limitations

Mismatched pairs (e.g. `(]`) are tolerated by the tracker: it pops the innermost matching opener, so the reported opener is the best local match.
