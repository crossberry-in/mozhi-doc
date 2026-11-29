---
anchorTitles: {}
title: "MZ3006 - Invalid Cast - Mozhi Error Reference"
description: "Historical documentation; release-specific behavior · errors/MZ3006.html"
section: "Error reference"
icon: "help"
order: 167
sourcePath: "errors/MZ3006.html"
scope: "historical"
imported: true
---

[← Back to Error Reference](/docs/reference-errors-index-html/)

MZ3006 · Runtime Error · ERROR

Invalid Cast

A runtime type cast failed because the value was not of the expected type.

## Cause

An explicit cast (e.g., int(hello)) was attempted on a value that cannot be converted.

## Examples

#### Example 1

**Problem:**

```text
s = hello_string
n = int(s)
```

hello cannot be parsed as an integer.

**Fix:**

Use try/catch: try { n = int(s) } catch { n = 0 }

## Hint

Use try/catch when parsing user input or untrusted data.

## Suggestion

Validate the input before casting, or use try/catch.

Copyright © 2026 crossberry-in.

[View on GitHub](https://github.com/crossberry-in/mozhi-doc)
