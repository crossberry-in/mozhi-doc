---
anchorTitles: {}
title: "MZ2007 - Undefined Type - Mozhi Error Reference"
description: "Historical documentation; release-specific behavior · errors/MZ2007.html"
section: "Error reference"
icon: "help"
order: 158
sourcePath: "errors/MZ2007.html"
scope: "historical"
imported: true
---

[← Back to Error Reference](/docs/reference-errors-index-html/)

MZ2007 · Type Error · ERROR

Undefined Type

A type name was used that has not been defined.

## Cause

The type referenced in a type annotation or struct literal does not exist.

## Examples

#### Example 1

**Problem:**

```text
user: Usr = Usr { name: Alice }
```

Usr is not a defined type (maybe misspelled).

**Fix:**

Use the correct type name: User

## Hint

Check the type name spelling. Types are case-sensitive.

## Suggestion

Define the type (struct/enum) or import the module.

## Related

[MZ2005](/docs/reference-errors-mz2005-html/) · [MZ2008](/docs/reference-errors-mz2008-html/)

Copyright © 2026 crossberry-in.

[View on GitHub](https://github.com/crossberry-in/mozhi-doc)
