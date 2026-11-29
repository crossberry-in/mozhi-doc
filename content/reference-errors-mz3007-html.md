---
anchorTitles: {}
title: "MZ3007 - Uncaught Error - Mozhi Error Reference"
description: "Historical documentation; release-specific behavior · errors/MZ3007.html"
section: "Error reference"
icon: "help"
order: 168
sourcePath: "errors/MZ3007.html"
scope: "historical"
imported: true
---

[← Back to Error Reference](/docs/reference-errors-index-html/)

MZ3007 · Runtime Error · ERROR

Uncaught Error

An error was thrown but no catch block was found to handle it.

## Cause

A throw statement was executed, but the error propagated to the top level without being caught.

## Examples

#### Example 1

**Problem:**

```text
fn divide(a, b) {
    if b == 0 {
        throw Error { message: div by zero }
    }
    return a / b
}
result = divide(10, 0)
```

No try/catch around the call to divide(10, 0).

**Fix:**

Wrap the call in try/catch.

## Hint

Use try/catch to handle errors at the appropriate level.

## Suggestion

Wrap error-throwing code in try/catch.

Copyright © 2026 crossberry-in.

[View on GitHub](https://github.com/crossberry-in/mozhi-doc)
