---
anchorTitles: {}
title: "MZ2009 - Trait Not Implemented - Mozhi Error Reference"
description: "Historical documentation; release-specific behavior · errors/MZ2009.html"
section: "Error reference"
icon: "help"
order: 160
sourcePath: "errors/MZ2009.html"
scope: "historical"
imported: true
---

[← Back to Error Reference](/docs/reference-errors-index-html/)

MZ2009 · Type Error · ERROR

Trait Not Implemented

A type was used where a trait was expected, but the type does not implement that trait.

## Cause

A function parameter expects a type that implements a specific trait, but the provided type does not implement it.

## Examples

#### Example 1

**Problem:**

```text
fn print_area(shape: Drawable) { echo(shape.area()) }
p = Point { x: 1, y: 2 }
print_area(p)
```

Point does not implement Drawable.

**Fix:**

Implement the trait for Point, or pass a type that already implements Drawable.

## Hint

Check which types implement the required trait.

## Suggestion

Implement the trait for the type, or use a different type.

## Related

[MZ2008](/docs/reference-errors-mz2008-html/)

Copyright © 2026 crossberry-in.

[View on GitHub](https://github.com/crossberry-in/mozhi-doc)
