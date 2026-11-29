---
anchorTitles: {}
title: "RUNTIME009 — runtime error"
description: "Historical documentation; release-specific behavior · errors/RUNTIME009.html"
section: "Error reference"
icon: "help"
order: 189
sourcePath: "errors/RUNTIME009.html"
scope: "historical"
imported: true
---

RUNTIME009

# runtime error

error

verified on v3.7.0
runtime
stable code

## What it means

The central engine classifies every top-level error message to a code. Messages that match no pattern receive this generic code so machine readers always see a valid `code` field.

## Trigger condition

Any runtime error whose message has no dedicated code yet (raised deep inside a built-in or native module without an AST position).

## Minimal failing example

```text
(any runtime failure whose message is not yet mapped)
```

## Verified fix

```text
(diagnose from the message text; the local diagnosis and docs index still apply)
```

The full original message is always preserved in the `reason` field.

## What the interpreter prints

```text
error[RUNTIME009]: runtime error
  --> app.mz:1:16
 1 | (any runtime failure whose message is not yet mapped)
   |                 ^
   |
reason: (the exact problem, with positions)
help:   (a suggested fix appears here)
docs:   https://crossberry-in.github.io/mozhi-doc/errors/RUNTIME009
```

Run `mozhi --json run app.mz` to get the same information as
machine-readable JSON (schema `mozhi.diagnostics.v1`), or `--verbose` to
also show grouped related diagnostics. See the [CLI reference](https://github.com/crossberry-in/mozhi/blob/main/docs/CLI.md).

## Suggested fix

Treat as a normal runtime error: read the message, check the docs index, and if it resembles a known pattern report an issue so it can get a dedicated code.

## Related syntax

Any

## Related diagnostics

*None*

## Reference links

- [All error codes](/docs/reference-errors-index-html/)
- [CLI reference — output flags and JSON schema](https://github.com/crossberry-in/mozhi/blob/main/docs/CLI.md)
- [Free AI Diagnosis for this error](/docs/reference-errors-ai-diagnosis-html/)

## Limitations

This is the classifier's fallback. Over time messages migrate to dedicated codes; the generic code remains reserved for unmapped cases.
