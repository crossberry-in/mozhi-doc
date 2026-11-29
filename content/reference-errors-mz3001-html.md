---
anchorTitles: {}
title: "MZ3001 - Null Dereference - Mozhi Error Reference"
description: "Historical documentation; release-specific behavior · errors/MZ3001.html"
section: "Error reference"
icon: "help"
order: 162
sourcePath: "errors/MZ3001.html"
scope: "historical"
imported: true
---

[← Back to Error Reference](/docs/reference-errors-index-html/)

MZ3001 · Runtime Error · ERROR

Null Dereference

An attempt was made to access a member of a null value.

## Cause

A variable or expression evaluated to null, and code attempted to access a field or method on it.

## Examples

#### Example 1

**Problem:**

```text
name: string? = null
echo(name.length)
```

name is null; accessing .length causes a null dereference.

**Fix:**

Check for null before accessing: if name != null { echo(name.length) }

## Hint

Always check nullable values before accessing members.

## Suggestion

Add a null check, or use the ?? operator for a default value.

Copyright © 2026 crossberry-in.

[View on GitHub](https://github.com/crossberry-in/mozhi-doc)
