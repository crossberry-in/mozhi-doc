---
anchorTitles: {}
title: "MZ1012 - Expected Opening Brace - Mozhi Error Reference"
description: "Historical documentation; release-specific behavior · errors/MZ1012.html"
section: "Error reference"
icon: "help"
order: 148
sourcePath: "errors/MZ1012.html"
scope: "historical"
imported: true
---

[← Back to Error Reference](/docs/reference-errors-index-html/)

MZ1012 · Parse Error · ERROR

Expected Opening Brace

An opening brace { was expected but not found.

## Cause

A block construct (function body, if/else, while, for, etc.) requires an opening brace.

## Examples

#### Example 1

**Problem:**

```text
fn add(a, b)
    return a + b
}
```

Missing { after the function signature.

**Fix:**

Add the opening brace: fn add(a, b) {

## Hint

All blocks in Mozhi use { } braces.

## Suggestion

Add the { at the position indicated.

## Related

[MZ1013](/docs/reference-errors-mz1013-html/)

Copyright © 2026 crossberry-in.

[View on GitHub](https://github.com/crossberry-in/mozhi-doc)
