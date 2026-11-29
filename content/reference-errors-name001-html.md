---
anchorTitles: {}
title: "NAME001 — undefined variable"
description: "Historical documentation; release-specific behavior · errors/NAME001.html"
section: "Error reference"
icon: "help"
order: 176
sourcePath: "errors/NAME001.html"
scope: "historical"
imported: true
---

NAME001

# undefined variable

error

verified on v3.7.0
name
stable code

## What it means

Identifier reads walk the local scope chain, then fall back to the built-in table. If neither knows the name, the lookup fails. The diagnostic suggests the closest known name (edit distance ≤ 2) from visible variables and built-ins.

## Trigger condition

A variable is read that was never declared in any visible scope.

## Minimal failing example

```text
let count = 1
echo(conut)
```

## Verified fix

```text
let count = 1
echo(count)
```

The message includes a `did you mean 'count'?` hint when a close match exists.

## What the interpreter prints

```text
error[NAME001]: undefined variable
  --> app.mz:1:16
 1 | let count = 1
   |                 ^
   |
reason: (the exact problem, with positions)
help:   (a suggested fix appears here)
docs:   https://crossberry-in.github.io/mozhi-doc/errors/NAME001
```

Run `mozhi --json run app.mz` to get the same information as
machine-readable JSON (schema `mozhi.diagnostics.v1`), or `--verbose` to
also show grouped related diagnostics. See the [CLI reference](https://github.com/crossberry-in/mozhi/blob/main/docs/CLI.md).

## Suggested fix

Fix the typo (see the suggestion), or declare the variable with `let`. Remember that user variables may shadow built-ins since v3.1.1.

## Related syntax

Variables and scopes, built-ins

## Related diagnostics

[NAME002](/docs/reference-errors-name002-html/)[PARSE003](/docs/reference-errors-parse003-html/)

## Reference links

- [All error codes](/docs/reference-errors-index-html/)
- [CLI reference — output flags and JSON schema](https://github.com/crossberry-in/mozhi/blob/main/docs/CLI.md)
- [Free AI Diagnosis for this error](/docs/reference-errors-ai-diagnosis-html/)

## Limitations

Suggestions are heuristic (edit distance ≤ 2). Scope-chain walk is bounded by the frames live at the failure point.
