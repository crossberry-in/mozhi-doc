---
anchorTitles: {}
title: "MZ1010 - Unterminated String - Mozhi Error Reference"
description: "Historical documentation; release-specific behavior · errors/MZ1010.html"
section: "Error reference"
icon: "help"
order: 146
sourcePath: "errors/MZ1010.html"
scope: "historical"
imported: true
---

[← Back to Error Reference](/docs/reference-errors-index-html/)

MZ1010 · Parse Error · ERROR

Unterminated String

A string literal was not closed with a matching double quote.

## Cause

The opening double quote of a string literal has no corresponding closing double quote.

## Examples

#### Example 1

**Problem:**

```text
name = Mozhi-without-closing-quote
```

Missing closing quote.

**Fix:**

Add the closing double quote at the end of the string.

## Hint

Strings must be on a single line and closed with a double quote.

## Suggestion

Add the closing double quote.

## Related

[MZ1009](/docs/reference-errors-mz1009-html/) · [MZ1011](/docs/reference-errors-mz1011-html/)

Copyright © 2026 crossberry-in.

[View on GitHub](https://github.com/crossberry-in/mozhi-doc)
