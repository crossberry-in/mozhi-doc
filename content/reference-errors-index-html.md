---
anchorTitles: {"lexer": "Lexer diagnostics", "parser": "Parser diagnostics", "names": "Name-resolution diagnostics", "runtime": "Runtime diagnostics", "imports": "Import diagnostics", "standard-library": "Standard-library diagnostics", "cli": "CLI diagnostics"}
title: "Mozhi error reference"
description: "Historical documentation; release-specific behavior · errors/index.html"
section: "Error reference"
icon: "help"
order: 196
sourcePath: "errors/index.html"
scope: "historical"
imported: true
---

Every diagnostic produced by the Mozhi interpreter carries a stable code, a source span,
a suggested fix and a link to its page. These pages document the **v3.7.0 central
diagnostics registry** — the same table the interpreter's CLI is built from, and this
site is generated from that registry, so codes and docs cannot drift apart. For the legacy
v2.x `MZ1xxx–MZ4xxx` specification pages, see
[the archived MZ1001 page](/docs/reference-errors-mz1001-html/) (also kept under `errors/`).

## Anatomy of a diagnostic

```text
error[LEX001]: illegal character in source
  --> app.mz:1:16
 1 | echo(string(5 ^ 3))
   |                ^
   |
reason: the character '^' is not part of the Mozhi language
help:   exponentiation is written with '**' in Mozhi, e.g. 5 ** 3
docs:   https://crossberry-in.github.io/mozhi-doc/errors/LEX001

── AI Diagnosis ────────────────────────────
 Replace `^` with `**`. For example, change `5 ^ 3` to `5 ** 3`.
 Note: AI-generated suggestion — may be wrong; the local diagnosis above is authoritative.
```

## Machine-readable output

Run `mozhi --json run app.mz` — diagnostics are printed to stderr as JSON
(schema `mozhi.diagnostics.v1`) with fields
`code, severity, category, message, reason, help, file, line, column, endLine, endColumn,
documentation`. Coordinates are 1-based; a column counts Unicode code points and a tab
counts as one column. See the [CLI reference](https://github.com/crossberry-in/mozhi/blob/main/docs/CLI.md).

## Free AI Diagnosis

Interactive runs attach a free, anonymous explanation below the local diagnostics — no API
key, no account. Details and privacy notes: [AI Diagnosis](/docs/reference-errors-ai-diagnosis-html/).

## Lexer diagnostics

| Code | Title | Severity |
| --- | --- | --- |
| [`LEX001`](/docs/reference-errors-lex001-html/) | illegal character in source | error |
| [`LEX002`](/docs/reference-errors-lex002-html/) | unterminated string literal | error |
| [`LEX003`](/docs/reference-errors-lex003-html/) | unknown escape sequence in string | warning |
| [`LEX004`](/docs/reference-errors-lex004-html/) | unterminated block comment | error |

## Parser diagnostics

| Code | Title | Severity |
| --- | --- | --- |
| [`PARSE001`](/docs/reference-errors-parse001-html/) | unexpected token | error |
| [`PARSE002`](/docs/reference-errors-parse002-html/) | unbalanced delimiter | error |
| [`PARSE003`](/docs/reference-errors-parse003-html/) | invalid assignment target | error |
| [`PARSE004`](/docs/reference-errors-parse004-html/) | expected an expression | error |
| [`PARSE005`](/docs/reference-errors-parse005-html/) | unexpected end of input | error |

## Name-resolution diagnostics

| Code | Title | Severity |
| --- | --- | --- |
| [`NAME001`](/docs/reference-errors-name001-html/) | undefined variable | error |
| [`NAME002`](/docs/reference-errors-name002-html/) | undefined function | error |

## Runtime diagnostics

| Code | Title | Severity |
| --- | --- | --- |
| [`RUNTIME001`](/docs/reference-errors-runtime001-html/) | type mismatch | error |
| [`RUNTIME002`](/docs/reference-errors-runtime002-html/) | division by zero | error |
| [`RUNTIME003`](/docs/reference-errors-runtime003-html/) | index out of range | error |
| [`RUNTIME004`](/docs/reference-errors-runtime004-html/) | undefined method | error |
| [`RUNTIME006`](/docs/reference-errors-runtime006-html/) | stack overflow | error |
| [`RUNTIME007`](/docs/reference-errors-runtime007-html/) | value is not callable | error |
| [`RUNTIME009`](/docs/reference-errors-runtime009-html/) | runtime error | error |
| [`RUNTIME010`](/docs/reference-errors-runtime010-html/) | wrong number of arguments | error |

## Import diagnostics

| Code | Title | Severity |
| --- | --- | --- |
| [`IMPORT001`](/docs/reference-errors-import001-html/) | module not found | error |
| [`IMPORT002`](/docs/reference-errors-import002-html/) | invalid import syntax | error |
| [`IMPORT003`](/docs/reference-errors-import003-html/) | imported module contains errors | error |

## Standard-library diagnostics

| Code | Title | Severity |
| --- | --- | --- |
| [`STDLIB001`](/docs/reference-errors-stdlib001-html/) | invalid argument to built-in function | error |

## CLI diagnostics

| Code | Title | Severity |
| --- | --- | --- |
| [`CLI001`](/docs/reference-errors-cli001-html/) | cannot open file | error |
| [`CLI002`](/docs/reference-errors-cli002-html/) | unknown command | error |
| [`CLI003`](/docs/reference-errors-cli003-html/) | missing required argument | error |
| [`CLI004`](/docs/reference-errors-cli004-html/) | diagnostic output truncated | info |
