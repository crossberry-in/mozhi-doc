---
anchorTitles: {}
title: "MZ2005 - Undefined Function - Mozhi Error Reference"
description: "Historical documentation; release-specific behavior · errors/MZ2005.html"
section: "Error reference"
icon: "help"
order: 156
sourcePath: "errors/MZ2005.html"
scope: "historical"
imported: true
---

[← Back to Error Reference](/docs/reference-errors-index-html/)

MZ2005 · Type Error · ERROR

Undefined Function

A function was called but has not been defined.

## Cause

The function name used in the call expression does not match any defined function.

## Examples

#### Example 1

**Problem:**

```text
result = calculate(5, 3)
```

calculate is not defined.

**Fix:**

Define the function before calling it, or check the spelling.

## Hint

Check the function name spelling. Functions are case-sensitive.

## Suggestion

Define the function, or import the module that contains it.

## Related

[MZ1001](/docs/reference-errors-mz1001-html/) · [MZ2007](/docs/reference-errors-mz2007-html/)

Copyright © 2026 crossberry-in.

[View on GitHub](https://github.com/crossberry-in/mozhi-doc)
