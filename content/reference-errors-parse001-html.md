---
anchorTitles: {}
title: "PARSE001 — unexpected token"
description: "Historical documentation; release-specific behavior · errors/PARSE001.html"
section: "Error reference"
icon: "help"
order: 178
sourcePath: "errors/PARSE001.html"
scope: "historical"
imported: true
---

PARSE001

# unexpected token

error

verified on v3.7.0
parser
stable code

## What it means

Mozhi is parsed with a recursive-descent/Pratt parser. Each construct states which tokens may follow; anything else is unexpected. The message always contains `found <token>` so you can see exactly what the parser saw.

## Trigger condition

The parser encounters a token that cannot continue the current construct — with the found token named in the message.

## Minimal failing example

```text
let x = (1 + 2
let y = 3
```

## Verified fix

```text
let x = (1 + 2)
let y = 3
```

Unbalanced delimiters also get a dedicated code (PARSE002) that names where the construct was opened.

## What the interpreter prints

```text
error[PARSE001]: unexpected token
  --> app.mz:1:16
 1 | let x = (1 + 2
   |                 ^
   |
reason: (the exact problem, with positions)
help:   (a suggested fix appears here)
docs:   https://crossberry-in.github.io/mozhi-doc/errors/PARSE001
```

Run `mozhi --json run app.mz` to get the same information as
machine-readable JSON (schema `mozhi.diagnostics.v1`), or `--verbose` to
also show grouped related diagnostics. See the [CLI reference](https://github.com/crossberry-in/mozhi/blob/main/docs/CLI.md).

## Suggested fix

Read the `found` part of the message; it names the offending token and position. Check the construct that starts on that line for a missing delimiter, comma or operator.

## Related syntax

Statements and declarations

## Related diagnostics

[PARSE002](/docs/reference-errors-parse002-html/)[PARSE004](/docs/reference-errors-parse004-html/)[PARSE005](/docs/reference-errors-parse005-html/)

## Reference links

- [All error codes](/docs/reference-errors-index-html/)
- [CLI reference — output flags and JSON schema](https://github.com/crossberry-in/mozhi/blob/main/docs/CLI.md)
- [Free AI Diagnosis for this error](/docs/reference-errors-ai-diagnosis-html/)

## Limitations

Identical duplicates are collapsed, and consequences of one root cause are grouped (shown with `--verbose`).
