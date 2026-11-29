---
anchorTitles: {}
title: "LEX002 — unterminated string literal"
description: "Historical documentation; release-specific behavior · errors/LEX002.html"
section: "Error reference"
icon: "help"
order: 134
sourcePath: "errors/LEX002.html"
scope: "historical"
imported: true
---

LEX002

# unterminated string literal

error

verified on v3.7.0
lexer
stable code

## What it means

The lexer scans from the opening `"` to the next `"`. When the input ends first, the string is unterminated — usually a missing quote or an accidentally swapped quote character.

## Trigger condition

A string literal reaches the end of the input without a closing double quote.

## Minimal failing example

```text
let msg = "hello
```

## Verified fix

```text
let msg = "hello"
```

The diagnostic names the line and column where the string started, so you can find the opening quote even in long files.

## What the interpreter prints

```text
error[LEX002]: unterminated string literal
  --> app.mz:1:16
 1 | let msg = "hello
   |                 ^
   |
reason: (the exact problem, with positions)
help:   (a suggested fix appears here)
docs:   https://crossberry-in.github.io/mozhi-doc/errors/LEX002
```

Run `mozhi --json run app.mz` to get the same information as
machine-readable JSON (schema `mozhi.diagnostics.v1`), or `--verbose` to
also show grouped related diagnostics. See the [CLI reference](https://github.com/crossberry-in/mozhi/blob/main/docs/CLI.md).

## Suggested fix

Add the closing quote. If the string legitimately contains a quote character, escape it as `\"`.

## Related syntax

String literals

## Related diagnostics

[LEX003](/docs/reference-errors-lex003-html/)

## Reference links

- [All error codes](/docs/reference-errors-index-html/)
- [CLI reference — output flags and JSON schema](https://github.com/crossberry-in/mozhi/blob/main/docs/CLI.md)
- [Free AI Diagnosis for this error](/docs/reference-errors-ai-diagnosis-html/)

## Limitations

For backward compatibility the token is still produced (running to end of input) in addition to the diagnostic, so downstream errors may also appear.
