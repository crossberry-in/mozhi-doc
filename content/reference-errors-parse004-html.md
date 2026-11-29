---
anchorTitles: {}
title: "PARSE004 — expected an expression"
description: "Historical documentation; release-specific behavior · errors/PARSE004.html"
section: "Error reference"
icon: "help"
order: 181
sourcePath: "errors/PARSE004.html"
scope: "historical"
imported: true
---

PARSE004

# expected an expression

error

verified on v3.7.0
parser
stable code

## What it means

Every expression must begin with a prefix-able token (literal, identifier, `(`, `[`, `{`, unary operator, `fn`, ...). Tokens that only occur \*between\* operands (like `)` or `,`) cannot start an expression.

## Trigger condition

An expression is required but the next token cannot start one — for example a closing parenthesis or operator in operand position.

## Minimal failing example

```text
let x = ( + 1)
```

## Verified fix

```text
let x = (1 + 1)
```

When the real problem is an illegal character, the parser groups this diagnostic under the LEX001 root cause.

## What the interpreter prints

```text
error[PARSE004]: expected an expression
  --> app.mz:1:16
 1 | let x = ( + 1)
   |                 ^
   |
reason: (the exact problem, with positions)
help:   (a suggested fix appears here)
docs:   https://crossberry-in.github.io/mozhi-doc/errors/PARSE004
```

Run `mozhi --json run app.mz` to get the same information as
machine-readable JSON (schema `mozhi.diagnostics.v1`), or `--verbose` to
also show grouped related diagnostics. See the [CLI reference](https://github.com/crossberry-in/mozhi/blob/main/docs/CLI.md).

## Suggested fix

Look at what precedes the position: usually an operand is missing between two operators, or a stray closing delimiter appeared early.

## Related syntax

Expressions, operators

## Related diagnostics

[LEX001](/docs/reference-errors-lex001-html/)[PARSE001](/docs/reference-errors-parse001-html/)

## Reference links

- [All error codes](/docs/reference-errors-index-html/)
- [CLI reference — output flags and JSON schema](https://github.com/crossberry-in/mozhi/blob/main/docs/CLI.md)
- [Free AI Diagnosis for this error](/docs/reference-errors-ai-diagnosis-html/)

## Limitations

Position points at the token that could not start the expression; the actual omission is usually slightly earlier in the line.
