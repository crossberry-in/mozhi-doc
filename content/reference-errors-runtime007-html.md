---
anchorTitles: {}
title: "RUNTIME007 — value is not callable"
description: "Historical documentation; release-specific behavior · errors/RUNTIME007.html"
section: "Error reference"
icon: "help"
order: 188
sourcePath: "errors/RUNTIME007.html"
scope: "historical"
imported: true
---

RUNTIME007

# value is not callable

error

verified on v3.7.0
runtime
stable code

## What it means

Only functions (user `fn`), built-ins, and native-module functions are callable. Calling anything else is an error — often the result of shadowing a function name with a variable, or calling a module constant like a function.

## Trigger condition

A value that is not a function is called: `x()` where `x` holds a number, string, array, etc.

## Minimal failing example

```text
let x = 5
x()
```

## Verified fix

```text
let x = 5
echo(string(x))
```

Call functions, not values. For module constants, access them without parentheses: `math.pi`, not `math.pi()`.

## What the interpreter prints

```text
error[RUNTIME007]: value is not callable
  --> app.mz:1:16
 1 | let x = 5
   |                 ^
   |
reason: (the exact problem, with positions)
help:   (a suggested fix appears here)
docs:   https://crossberry-in.github.io/mozhi-doc/errors/RUNTIME007
```

Run `mozhi --json run app.mz` to get the same information as
machine-readable JSON (schema `mozhi.diagnostics.v1`), or `--verbose` to
also show grouped related diagnostics. See the [CLI reference](https://github.com/crossberry-in/mozhi/blob/main/docs/CLI.md).

## Suggested fix

Check what the name holds at the call site; rename one of the conflicting bindings.

## Related syntax

Function calls, modules

## Related diagnostics

[NAME002](/docs/reference-errors-name002-html/)[RUNTIME004](/docs/reference-errors-runtime004-html/)

## Reference links

- [All error codes](/docs/reference-errors-index-html/)
- [CLI reference — output flags and JSON schema](https://github.com/crossberry-in/mozhi/blob/main/docs/CLI.md)
- [Free AI Diagnosis for this error](/docs/reference-errors-ai-diagnosis-html/)

## Limitations

Native objects report a separate message ('Native object is not callable') under the same code.
