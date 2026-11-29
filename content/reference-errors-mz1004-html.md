---
anchorTitles: {}
title: "MZ1004 - Cannot Reassign Constant - Mozhi Error Reference"
description: "Historical documentation; release-specific behavior · errors/MZ1004.html"
section: "Error reference"
icon: "help"
order: 140
sourcePath: "errors/MZ1004.html"
scope: "historical"
imported: true
---

[← Back to Error Reference](/docs/reference-errors-index-html/)

MZ1004 · Parse Error · ERROR

Cannot Reassign Constant

An attempt was made to modify a value declared with the const keyword.

## Cause

Constants declared with const are immutable. Attempting to reassign a constant produces this error.

## Examples

#### Example 1

**Problem:**

```text
const PI = 3.14159
PI = 3.0
```

Attempting to reassign a constant.

**Fix:**

Use a regular variable (not const) if you need to modify the value.

## Hint

Constants provide safety. If a value should never change, declare it with const.

## Suggestion

Remove the reassignment, or change const to a regular variable.

Copyright © 2026 crossberry-in.

[View on GitHub](https://github.com/crossberry-in/mozhi-doc)
