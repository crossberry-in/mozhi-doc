---
anchorTitles: {}
title: "MZ3004 - Stack Overflow - Mozhi Error Reference"
description: "Historical documentation; release-specific behavior · errors/MZ3004.html"
section: "Error reference"
icon: "help"
order: 165
sourcePath: "errors/MZ3004.html"
scope: "historical"
imported: true
---

[← Back to Error Reference](/docs/reference-errors-index-html/)

MZ3004 · Runtime Error · ERROR

Stack Overflow

The call stack exceeded its maximum depth, usually due to unbounded recursion.

## Cause

A recursive function called itself too many times without reaching a base case.

## Examples

#### Example 1

**Problem:**

```text
fn recurse(n) {
    return recurse(n + 1)
}
recurse(0)
```

No base case. Infinite recursion.

**Fix:**

Add a base case: if n >= 1000 { return }

## Hint

Ensure recursive functions have a terminating base case.

## Suggestion

Add a base case, or convert recursion to iteration.

Copyright © 2026 crossberry-in.

[View on GitHub](https://github.com/crossberry-in/mozhi-doc)
