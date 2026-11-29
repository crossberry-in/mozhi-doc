---
anchorTitles: {}
title: "MZ3003 - Division by Zero - Mozhi Error Reference"
description: "Historical documentation; release-specific behavior · errors/MZ3003.html"
section: "Error reference"
icon: "help"
order: 164
sourcePath: "errors/MZ3003.html"
scope: "historical"
imported: true
---

[← Back to Error Reference](/docs/reference-errors-index-html/)

MZ3003 · Runtime Error · ERROR

Division by Zero

An integer division or modulo operation was performed with a divisor of zero.

## Cause

Dividing by zero is undefined for integers and causes a runtime error.

## Examples

#### Example 1

**Problem:**

```text
result = 10 / 0
```

Division by zero.

**Fix:**

Check the divisor before dividing: if b != 0 { result = a / b }

## Hint

Float division by zero returns infinity, not an error. Only integer division by zero errors.

## Suggestion

Add a check: if divisor != 0 before dividing.

Copyright © 2026 crossberry-in.

[View on GitHub](https://github.com/crossberry-in/mozhi-doc)
