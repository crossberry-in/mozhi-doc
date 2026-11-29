---
anchorTitles: {}
title: "MZ3002 - Index Out of Bounds - Mozhi Error Reference"
description: "Historical documentation; release-specific behavior · errors/MZ3002.html"
section: "Error reference"
icon: "help"
order: 163
sourcePath: "errors/MZ3002.html"
scope: "historical"
imported: true
---

[← Back to Error Reference](/docs/reference-errors-index-html/)

MZ3002 · Runtime Error · ERROR

Index Out of Bounds

An array index was accessed that is outside the valid range.

## Cause

The index used to access an array element is negative or greater than or equal to the array length.

## Examples

#### Example 1

**Problem:**

```text
arr = [1, 2, 3]
echo(arr[5])
```

arr has 3 elements (indices 0-2); index 5 is out of bounds.

**Fix:**

Check the index before accessing: if 5 < len(arr) { echo(arr[5]) }

## Hint

Array indices are 0-based. Valid range: 0 to len(arr)-1.

## Suggestion

Check the index with index < len(arr) before accessing.

Copyright © 2026 crossberry-in.

[View on GitHub](https://github.com/crossberry-in/mozhi-doc)
