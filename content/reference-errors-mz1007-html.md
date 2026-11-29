---
anchorTitles: {}
title: "MZ1007 - Missing Semicolon - Mozhi Error Reference"
description: "Historical documentation; release-specific behavior · errors/MZ1007.html"
section: "Error reference"
icon: "help"
order: 143
sourcePath: "errors/MZ1007.html"
scope: "historical"
imported: true
---

[← Back to Error Reference](/docs/reference-errors-index-html/)

MZ1007 · Parse Error · ERROR

Missing Semicolon

A semicolon was expected between statements in a for loop header.

## Cause

C-style for loops require semicolons to separate the initializer, condition, and increment parts.

## Examples

#### Example 1

**Problem:**

```text
for i = 0 i < 10; i += 1 {
    echo(i)
}
```

Missing semicolon after the initializer.

**Fix:**

Add the semicolon: for i = 0; i < 10; i += 1

## Hint

For loop syntax: for init; condition; increment { body }

## Suggestion

Add the missing semicolon at the position indicated.

## Related

[MZ1002](/docs/reference-errors-mz1002-html/)

Copyright © 2026 crossberry-in.

[View on GitHub](https://github.com/crossberry-in/mozhi-doc)
