---
anchorTitles: {}
title: "NAME002 — undefined function"
description: "Historical documentation; release-specific behavior · errors/NAME002.html"
section: "Error reference"
icon: "help"
order: 177
sourcePath: "errors/NAME002.html"
scope: "historical"
imported: true
---

NAME002

# undefined function

error

verified on v3.7.0
name
stable code

## What it means

Calls resolve in order: local/global variables holding functions, built-in table, module members (`module.func`). An unresolvable name produces this diagnostic with the offending name in the message.

## Trigger condition

A call names a function that does not exist — neither a user function, a built-in, nor a member of the targeted module.

## Minimal failing example

```text
upcase("hello")
```

## Verified fix

```text
echo("hello")
```

Mozhi has no global `upcase`; use the built-ins that exist (echo, len, string, ...) or functions from an imported module.

## What the interpreter prints

```text
error[NAME002]: undefined function
  --> app.mz:1:16
 1 | upcase("hello")
   |                 ^
   |
reason: (the exact problem, with positions)
help:   (a suggested fix appears here)
docs:   https://crossberry-in.github.io/mozhi-doc/errors/NAME002
```

Run `mozhi --json run app.mz` to get the same information as
machine-readable JSON (schema `mozhi.diagnostics.v1`), or `--verbose` to
also show grouped related diagnostics. See the [CLI reference](https://github.com/crossberry-in/mozhi/blob/main/docs/CLI.md).

## Suggested fix

Check the spelling against the built-in list and your imports. For module functions the import must come first: `import math` then `math.pow(2, 10)`.

## Related syntax

Function calls, imports

## Related diagnostics

[NAME001](/docs/reference-errors-name001-html/)[IMPORT001](/docs/reference-errors-import001-html/)

## Reference links

- [All error codes](/docs/reference-errors-index-html/)
- [CLI reference — output flags and JSON schema](https://github.com/crossberry-in/mozhi/blob/main/docs/CLI.md)
- [Free AI Diagnosis for this error](/docs/reference-errors-ai-diagnosis-html/)

## Limitations

Argument-count mismatches are NOT errors in Mozhi (missing parameters read as null, extras are ignored) — that leniency is a language property, not a bug.
