---
anchorTitles: {}
title: "MZ1013 - Expected Closing Brace - Mozhi Error Reference"
description: "Historical documentation; release-specific behavior · errors/MZ1013.html"
section: "Error reference"
icon: "help"
order: 149
sourcePath: "errors/MZ1013.html"
scope: "historical"
imported: true
---

[← Back to Error Reference](/docs/reference-errors-index-html/)

MZ1013 · Parse Error · ERROR

Expected Closing Brace

A closing brace } was expected but not found.

## Cause

A block was opened with { but never closed with }.

## Examples

#### Example 1

**Problem:**

```text
fn add(a, b) {
    return a + b
```

Missing } at the end of the function.

**Fix:**

Add the closing brace } at the end of the block.

## Hint

Every { must have a matching }.

## Suggestion

Add the missing } at the end of the block.

## Related

[MZ1012](/docs/reference-errors-mz1012-html/)

Copyright © 2026 crossberry-in.

[View on GitHub](https://github.com/crossberry-in/mozhi-doc)
