---
anchorTitles: {}
title: "MZ1009 - Invalid Escape Sequence - Mozhi Error Reference"
description: "Historical documentation; release-specific behavior · errors/MZ1009.html"
section: "Error reference"
icon: "help"
order: 145
sourcePath: "errors/MZ1009.html"
scope: "historical"
imported: true
---

[← Back to Error Reference](/docs/reference-errors-index-html/)

MZ1009 · Parse Error · ERROR

Invalid Escape Sequence

An unknown escape sequence was used in a string literal.

## Cause

The backslash in a string literal is followed by a character that is not a valid escape sequence.

## Examples

#### Example 1

**Problem:**

```text
path = C-backslash-Users
```

An invalid escape sequence was used.

**Fix:**

Use valid escapes: backslash-n, backslash-t, backslash-quote, backslash-backslash.

## Hint

Valid escapes: backslash-n (newline), backslash-t (tab), backslash-quote, backslash-backslash.

## Suggestion

Replace the invalid escape with a valid one, or escape the backslash.

## Related

[MZ1010](/docs/reference-errors-mz1010-html/)

Copyright © 2026 crossberry-in.

[View on GitHub](https://github.com/crossberry-in/mozhi-doc)
