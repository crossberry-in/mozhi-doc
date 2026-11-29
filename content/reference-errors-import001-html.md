---
anchorTitles: {}
title: "IMPORT001 — module not found"
description: "Historical documentation; release-specific behavior · errors/IMPORT001.html"
section: "Error reference"
icon: "help"
order: 130
sourcePath: "errors/IMPORT001.html"
scope: "historical"
imported: true
---

IMPORT001

# module not found

error

verified on v3.7.0
import
stable code

## What it means

Import resolution tries, in order: built-in native modules (math, json, web, http, fs, db, template), local library paths, and the public registry (auto-download on first use). Exhausting all paths yields this diagnostic.

## Trigger condition

An import names a module that cannot be found: not a built-in module, not in `./.mozhi/libs/`, `~/.mozhi/libs/`, or the project tree.

## Minimal failing example

```text
import physics
```

## Verified fix

```text
import math
```

Built-in modules always resolve: math, json, web, http, fs, db, template.

## What the interpreter prints

```text
error[IMPORT001]: module not found
  --> app.mz:1:16
 1 | import physics
   |                 ^
   |
reason: (the exact problem, with positions)
help:   (a suggested fix appears here)
docs:   https://crossberry-in.github.io/mozhi-doc/errors/IMPORT001
```

Run `mozhi --json run app.mz` to get the same information as
machine-readable JSON (schema `mozhi.diagnostics.v1`), or `--verbose` to
also show grouped related diagnostics. See the [CLI reference](https://github.com/crossberry-in/mozhi/blob/main/docs/CLI.md).

## Suggested fix

Use a built-in module name, or put the library file in `./.mozhi/libs/<name>.mz`, or run `mozhi add <package>` for registry packages.

## Related syntax

import statement

## Related diagnostics

[IMPORT002](/docs/reference-errors-import002-html/)[IMPORT003](/docs/reference-errors-import003-html/)

## Reference links

- [All error codes](/docs/reference-errors-index-html/)
- [CLI reference — output flags and JSON schema](https://github.com/crossberry-in/mozhi/blob/main/docs/CLI.md)
- [Free AI Diagnosis for this error](/docs/reference-errors-ai-diagnosis-html/)

## Limitations

Auto-download needs network access; offline environments only see local+built-in modules (the plain message lists the paths that were tried).
