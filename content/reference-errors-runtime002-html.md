---
anchorTitles: {}
title: "RUNTIME002 — division by zero"
description: "Historical documentation; release-specific behavior · errors/RUNTIME002.html"
section: "Error reference"
icon: "help"
order: 184
sourcePath: "errors/RUNTIME002.html"
scope: "historical"
imported: true
---

RUNTIME002

# division by zero

error

verified on v3.7.0
runtime
stable code

## What it means

Integer and float division by zero is undefined in Mozhi and reported instead of producing infinity or crashing.

## Trigger condition

A `/` or `%` operation has a zero right-hand side.

## Minimal failing example

```text
let n = 0
echo(10 / n)
```

## Verified fix

```text
let n = 0
if n != 0 { echo(10 / n) } else { echo("n is zero") }
```

Guard the divisor, or use a fallback value.

## What the interpreter prints

```text
error[RUNTIME002]: division by zero
  --> app.mz:1:16
 1 | let n = 0
   |                 ^
   |
reason: (the exact problem, with positions)
help:   (a suggested fix appears here)
docs:   https://crossberry-in.github.io/mozhi-doc/errors/RUNTIME002
```

Run `mozhi --json run app.mz` to get the same information as
machine-readable JSON (schema `mozhi.diagnostics.v1`), or `--verbose` to
also show grouped related diagnostics. See the [CLI reference](https://github.com/crossberry-in/mozhi/blob/main/docs/CLI.md).

## Suggested fix

Check the divisor before dividing; for user input, validate with a condition first.

## Related syntax

Arithmetic operators

## Related diagnostics

[RUNTIME001](/docs/reference-errors-runtime001-html/)

## Reference links

- [All error codes](/docs/reference-errors-index-html/)
- [CLI reference — output flags and JSON schema](https://github.com/crossberry-in/mozhi/blob/main/docs/CLI.md)
- [Free AI Diagnosis for this error](/docs/reference-errors-ai-diagnosis-html/)

## Limitations

Float division also rejects zero (Mozhi does not produce IEEE infinities).
