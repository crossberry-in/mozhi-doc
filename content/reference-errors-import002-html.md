---
anchorTitles: {}
title: "IMPORT002 — invalid import syntax"
description: "Historical documentation; release-specific behavior · errors/IMPORT002.html"
section: "Error reference"
icon: "help"
order: 131
sourcePath: "errors/IMPORT002.html"
scope: "historical"
imported: true
---

IMPORT002

# invalid import syntax

error

verified on v3.7.0
import
stable code

## What it means

`import` is a bare keyword statement in Mozhi, not a function: the module name follows directly without parentheses or quotes. The aliased form is `import alias from "package"`.

## Trigger condition

Import syntax that Mozhi does not support — most commonly `import("math")`, treating import as a function call.

## Minimal failing example

```text
import("math")
```

## Verified fix

```text
import math
```

Verified behavior: bare keyword form loads the built-in module; the call form is a parse error.

## What the interpreter prints

```text
error[IMPORT002]: invalid import syntax
  --> app.mz:1:16
 1 | import("math")
   |                 ^
   |
reason: (the exact problem, with positions)
help:   (a suggested fix appears here)
docs:   https://crossberry-in.github.io/mozhi-doc/errors/IMPORT002
```

Run `mozhi --json run app.mz` to get the same information as
machine-readable JSON (schema `mozhi.diagnostics.v1`), or `--verbose` to
also show grouped related diagnostics. See the [CLI reference](https://github.com/crossberry-in/mozhi/blob/main/docs/CLI.md).

## Suggested fix

Write `import math` (no parentheses, no quotes). For aliases: `import http from "mozhi-http"`.

## Related syntax

import statement

## Related diagnostics

[IMPORT001](/docs/reference-errors-import001-html/)

## Reference links

- [All error codes](/docs/reference-errors-index-html/)
- [CLI reference — output flags and JSON schema](https://github.com/crossberry-in/mozhi/blob/main/docs/CLI.md)
- [Free AI Diagnosis for this error](/docs/reference-errors-ai-diagnosis-html/)

## Limitations

The diagnostic fires specifically when `(` follows `import`; other malformed imports surface as PARSE001.
