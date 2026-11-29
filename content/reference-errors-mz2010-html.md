---
anchorTitles: {}
title: "MZ2010 - Field Not Found - Mozhi Error Reference"
description: "Historical documentation; release-specific behavior · errors/MZ2010.html"
section: "Error reference"
icon: "help"
order: 161
sourcePath: "errors/MZ2010.html"
scope: "historical"
imported: true
---

[← Back to Error Reference](/docs/reference-errors-index-html/)

MZ2010 · Type Error · ERROR

Field Not Found

A struct field was accessed that does not exist on the struct type.

## Cause

The field name used in dot notation does not match any field declared in the struct.

## Examples

#### Example 1

**Problem:**

```text
struct User { name: string, age: int }
u = User { name: Alice, age: 30 }
echo(u.nme)
```

nme is misspelled (should be name).

**Fix:**

Use the correct field name: u.name

## Hint

Check the struct definition for available fields.

## Suggestion

Use the correct field name, or add the field to the struct.

## Related

[MZ2007](/docs/reference-errors-mz2007-html/)

Copyright © 2026 crossberry-in.

[View on GitHub](https://github.com/crossberry-in/mozhi-doc)
