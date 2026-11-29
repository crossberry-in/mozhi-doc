---
anchorTitles: {}
title: "LEX003 — unknown escape sequence in string"
description: "Historical documentation; release-specific behavior · errors/LEX003.html"
section: "Error reference"
icon: "help"
order: 135
sourcePath: "errors/LEX003.html"
scope: "historical"
imported: true
---

LEX003

# unknown escape sequence in string

warning

verified on v3.7.0
lexer
stable code

## What it means

Mozhi supports exactly six escapes: `\n`, `\t`, `\r`, `\"`, `\\` and `\0`. Anything else after a backslash is kept literally and reported as a warning — the program still runs.

## Trigger condition

A string contains an escape sequence the language does not define, e.g. `\q` or `\x`.

## Minimal failing example

```text
echo("col1\qcol2")
```

## Verified fix

```text
echo("col1\\qcol2")
```

Use `\\` when a literal backslash is intended, or pick one of the six supported escapes.

## What the interpreter prints

```text
error[LEX003]: unknown escape sequence in string
  --> app.mz:1:16
 1 | echo("col1\qcol2")
   |                 ^
   |
reason: (the exact problem, with positions)
help:   (a suggested fix appears here)
docs:   https://crossberry-in.github.io/mozhi-doc/errors/LEX003
```

Run `mozhi --json run app.mz` to get the same information as
machine-readable JSON (schema `mozhi.diagnostics.v1`), or `--verbose` to
also show grouped related diagnostics. See the [CLI reference](https://github.com/crossberry-in/mozhi/blob/main/docs/CLI.md).

## Suggested fix

Replace the unknown escape with the intended character or escape the backslash.

## Related syntax

String literals, escape sequences

## Related diagnostics

[LEX002](/docs/reference-errors-lex002-html/)

## Reference links

- [All error codes](/docs/reference-errors-index-html/)
- [CLI reference — output flags and JSON schema](https://github.com/crossberry-in/mozhi/blob/main/docs/CLI.md)
- [Free AI Diagnosis for this error](/docs/reference-errors-ai-diagnosis-html/)

## Limitations

This is a warning (severity `warning`), not an error: the exit code is not affected. The diagnostic was added in v3.2.0; older versions silently accepted unknown escapes.
