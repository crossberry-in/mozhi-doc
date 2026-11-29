---
anchorTitles: {}
title: "MZ2004 - Non-Exhaustive Match - Mozhi Error Reference"
description: "Historical documentation; release-specific behavior · errors/MZ2004.html"
section: "Error reference"
icon: "help"
order: 155
sourcePath: "errors/MZ2004.html"
scope: "historical"
imported: true
---

[← Back to Error Reference](/docs/reference-errors-index-html/)

MZ2004 · Type Error · WARNING

Non-Exhaustive Match

A match expression does not cover all possible values of the scrutinee type.

## Cause

For enums, all variants must be covered. For integers and strings, a wildcard (\_) arm is required for exhaustiveness.

## Examples

#### Example 1

**Problem:**

```text
enum Color { Red, Green, Blue }
c = Color::Red
match c {
    Color::Red => echo(red)
    Color::Green => echo(green)
}
```

Color::Blue is not handled.

**Fix:**

Add the missing case or a wildcard: \_ => echo(unknown)

## Hint

Add a wildcard arm (\_) to handle all remaining cases.

## Suggestion

Add the missing cases, or add \_ as a default.

Copyright © 2026 crossberry-in.

[View on GitHub](https://github.com/crossberry-in/mozhi-doc)
