---
anchorTitles: {}
title: "MZ2002 - Variable Shadowing - Mozhi Error Reference"
description: "Historical documentation; release-specific behavior · errors/MZ2002.html"
section: "Error reference"
icon: "help"
order: 153
sourcePath: "errors/MZ2002.html"
scope: "historical"
imported: true
---

[← Back to Error Reference](/docs/reference-errors-index-html/)

MZ2002 · Type Error · WARNING

Variable Shadowing

A variable was declared with the same name as an existing variable in the same scope.

## Cause

Redeclaring a variable in the same scope shadows (hides) the previous declaration. This is allowed but may indicate a mistake.

## Examples

#### Example 1

**Problem:**

```text
x = 10
x = 20
x = hello_string
```

x is reassigned with a different type.

**Fix:**

Use a different variable name for the new value.

## Hint

Shadowing is legal but can cause confusion. Use distinct names.

## Suggestion

Use a different variable name.

Copyright © 2026 crossberry-in.

[View on GitHub](https://github.com/crossberry-in/mozhi-doc)
