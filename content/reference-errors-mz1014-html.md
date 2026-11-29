---
anchorTitles: {}
title: "MZ1014 - Expected Opening Parenthesis - Mozhi Error Reference"
description: "Historical documentation; release-specific behavior · errors/MZ1014.html"
section: "Error reference"
icon: "help"
order: 150
sourcePath: "errors/MZ1014.html"
scope: "historical"
imported: true
---

[← Back to Error Reference](/docs/reference-errors-index-html/)

MZ1014 · Parse Error · ERROR

Expected Opening Parenthesis

An opening parenthesis ( was expected but not found.

## Cause

A function declaration or call requires parentheses around parameters/arguments.

## Examples

#### Example 1

**Problem:**

```text
fn add a, b {
    return a + b
}
```

Missing ( around parameters.

**Fix:**

Add parentheses: fn add(a, b) {

## Hint

Function signatures require ( ) around the parameter list.

## Suggestion

Add the ( at the position indicated.

## Related

[MZ1015](/docs/reference-errors-mz1015-html/)

Copyright © 2026 crossberry-in.

[View on GitHub](https://github.com/crossberry-in/mozhi-doc)
