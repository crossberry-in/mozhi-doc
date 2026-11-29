---
anchorTitles: {}
title: "MZ1005 - Break Outside Loop - Mozhi Error Reference"
description: "Historical documentation; release-specific behavior · errors/MZ1005.html"
section: "Error reference"
icon: "help"
order: 141
sourcePath: "errors/MZ1005.html"
scope: "historical"
imported: true
---

[← Back to Error Reference](/docs/reference-errors-index-html/)

MZ1005 · Parse Error · ERROR

Break Outside Loop

The break statement was used outside of a loop construct.

## Cause

The break statement can only appear inside the body of a while, for, or for-in loop.

## Examples

#### Example 1

**Problem:**

```text
fn check(x) {
    if x > 0 {
        break
    }
}
```

break is used inside an if statement, not a loop.

**Fix:**

Use return instead of break to exit a function.

## Hint

break exits the innermost loop. Use return to exit a function.

## Suggestion

Move the break inside a loop, or use return.

## Related

[MZ1006](/docs/reference-errors-mz1006-html/)

Copyright © 2026 crossberry-in.

[View on GitHub](https://github.com/crossberry-in/mozhi-doc)
