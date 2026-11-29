---
anchorTitles: {}
title: "MZ1008 - Integer Overflow - Mozhi Error Reference"
description: "Historical documentation; release-specific behavior · errors/MZ1008.html"
section: "Error reference"
icon: "help"
order: 144
sourcePath: "errors/MZ1008.html"
scope: "historical"
imported: true
---

[← Back to Error Reference](/docs/reference-errors-index-html/)

MZ1008 · Parse Error · ERROR

Integer Overflow

An integer literal exceeds the range of the target integer type.

## Cause

The integer literal is too large to fit in the declared or inferred integer type.

## Examples

#### Example 1

**Problem:**

```text
x: int8 = 200
```

200 exceeds the int8 range (-128 to 127).

**Fix:**

Use a larger type: x: int16 = 200

## Hint

int8: -128..127, int16: -32768..32767, int32: -2B..2B, int64: -9Q..9Q

## Suggestion

Use a larger integer type or a float type.

## Related

[MZ2003](/docs/reference-errors-mz2003-html/)

Copyright © 2026 crossberry-in.

[View on GitHub](https://github.com/crossberry-in/mozhi-doc)
