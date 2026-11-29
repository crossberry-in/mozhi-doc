---
anchorTitles: {}
title: "MZ2008 - Undefined Trait - Mozhi Error Reference"
description: "Historical documentation; release-specific behavior · errors/MZ2008.html"
section: "Error reference"
icon: "help"
order: 159
sourcePath: "errors/MZ2008.html"
scope: "historical"
imported: true
---

[← Back to Error Reference](/docs/reference-errors-index-html/)

MZ2008 · Type Error · ERROR

Undefined Trait

A trait name was used in an impl block but has not been defined.

## Cause

The trait referenced in impl TraitName for TypeName does not exist.

## Examples

#### Example 1

**Problem:**

```text
impl Drawble for Circle { fn draw() {} }
```

Drawble is misspelled (should be Drawable).

**Fix:**

Use the correct trait name: Drawable

## Hint

Check the trait name spelling.

## Suggestion

Define the trait, or use the correct name.

## Related

[MZ2007](/docs/reference-errors-mz2007-html/) · [MZ2009](/docs/reference-errors-mz2009-html/)

Copyright © 2026 crossberry-in.

[View on GitHub](https://github.com/crossberry-in/mozhi-doc)
