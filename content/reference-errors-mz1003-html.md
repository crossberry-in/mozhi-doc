---
anchorTitles: {}
title: "MZ1003 - Type Mismatch - Mozhi Error Reference"
description: "Historical documentation; release-specific behavior · errors/MZ1003.html"
section: "Error reference"
icon: "help"
order: 139
sourcePath: "errors/MZ1003.html"
scope: "historical"
imported: true
---

[← Back to Error Reference](/docs/reference-errors-index-html/)

MZ1003 · Parse Error · ERROR

Type Mismatch

The value assigned to a variable does not match the declared type.

## Cause

A variable with an explicit type annotation was assigned a value of an incompatible type. Mozhi performs static type checking at compile time.

## Examples

#### Example 1

**Problem:**

```text
count: int = hello_string
```

A string value is assigned to a variable declared as int.

**Fix:**

Assign an integer value: count: int = 42. Or change the type to string.

#### Example 2

**Problem:**

```text
flag: bool = 1
```

An integer is assigned to a bool variable (no implicit conversion).

**Fix:**

Use a boolean literal: flag: bool = true

## Hint

Mozhi does not implicitly convert between unrelated types. Use explicit casts for numeric types.

## Suggestion

Check the declared type and ensure the assigned value matches.

## Related

[MZ2003](/docs/reference-errors-mz2003-html/)

Copyright © 2026 crossberry-in.

[View on GitHub](https://github.com/crossberry-in/mozhi-doc)
