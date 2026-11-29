---
anchorTitles: {}
title: "LEX004 — unterminated block comment"
description: "Historical documentation; release-specific behavior · errors/LEX004.html"
section: "Error reference"
icon: "help"
order: 136
sourcePath: "errors/LEX004.html"
scope: "historical"
imported: true
---

LEX004

# unterminated block comment

error

verified on v3.7.0
lexer
stable code

## What it means

Block comments nest in Mozhi (`/\* /\* \*/ \*/` is one comment). When the scanner runs out of input while the nesting depth is still positive, the whole remainder of the file is comment — usually a missing `\*/` or an accidentally nested opener.

## Trigger condition

A `/\*` block comment is never closed with `\*/` before the end of the input.

## Minimal failing example

```text
/* TODO: fix this
fn main() {
  echo("unreachable")
}
```

## Verified fix

```text
/* TODO: fix this */
fn main() {
  echo("reachable")
}
```

The diagnostic points at the line/column where the comment opened.

## What the interpreter prints

```text
error[LEX004]: unterminated block comment
  --> app.mz:1:16
 1 | /* TODO: fix this
   |                 ^
   |
reason: (the exact problem, with positions)
help:   (a suggested fix appears here)
docs:   https://crossberry-in.github.io/mozhi-doc/errors/LEX004
```

Run `mozhi --json run app.mz` to get the same information as
machine-readable JSON (schema `mozhi.diagnostics.v1`), or `--verbose` to
also show grouped related diagnostics. See the [CLI reference](https://github.com/crossberry-in/mozhi/blob/main/docs/CLI.md).

## Suggested fix

Close the comment with `\*/`. Prefer `//` line comments for short notes.

## Related syntax

Comments

## Related diagnostics

*None*

## Reference links

- [All error codes](/docs/reference-errors-index-html/)
- [CLI reference — output flags and JSON schema](https://github.com/crossberry-in/mozhi/blob/main/docs/CLI.md)
- [Free AI Diagnosis for this error](/docs/reference-errors-ai-diagnosis-html/)

## Limitations

The diagnostic reports the opening position; finding the intended close point is up to you.
