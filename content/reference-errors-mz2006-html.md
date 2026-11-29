---
anchorTitles: {}
title: "MZ2006 - Argument Count Mismatch - Mozhi Error Reference"
description: "Historical documentation; release-specific behavior · errors/MZ2006.html"
section: "Error reference"
icon: "help"
order: 157
sourcePath: "errors/MZ2006.html"
scope: "historical"
imported: true
---

[← Back to Error Reference](/docs/reference-errors-index-html/)

MZ2006 · Type Error · ERROR

Argument Count Mismatch

A function was called with the wrong number of arguments.

## Cause

The number of arguments passed does not match the number of parameters declared.

## Examples

#### Example 1

**Problem:**

```text
fn add(a, b) { return a + b }
result = add(1, 2, 3)
```

add takes 2 parameters but 3 arguments were passed.

**Fix:**

Pass the correct number of arguments: add(1, 2)

## Hint

Check the function declaration for the expected parameter count.

## Suggestion

Pass the correct number of arguments.

## Related

[MZ2005](/docs/reference-errors-mz2005-html/)

Copyright © 2026 crossberry-in.

[View on GitHub](https://github.com/crossberry-in/mozhi-doc)
