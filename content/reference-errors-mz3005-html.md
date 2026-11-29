---
anchorTitles: {}
title: "MZ3005 - Out of Memory - Mozhi Error Reference"
description: "Historical documentation; release-specific behavior · errors/MZ3005.html"
section: "Error reference"
icon: "help"
order: 166
sourcePath: "errors/MZ3005.html"
scope: "historical"
imported: true
---

[← Back to Error Reference](/docs/reference-errors-index-html/)

MZ3005 · Runtime Error · ERROR

Out of Memory

The runtime failed to allocate memory on the heap.

## Cause

The program attempted to allocate more memory than the system can provide.

## Examples

#### Example 1

**Problem:**

```text
big = []
while true {
    big.push(0)
}
```

Infinite loop appending to an array.

**Fix:**

Limit the array size or process data in chunks.

## Hint

Check for memory leaks, infinite loops, or excessively large data structures.

## Suggestion

Reduce memory usage, or process data in chunks.

Copyright © 2026 crossberry-in.

[View on GitHub](https://github.com/crossberry-in/mozhi-doc)
