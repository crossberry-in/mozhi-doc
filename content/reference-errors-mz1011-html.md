---
anchorTitles: {}
title: "MZ1011 - Unterminated Comment - Mozhi Error Reference"
description: "Historical documentation; release-specific behavior · errors/MZ1011.html"
section: "Error reference"
icon: "help"
order: 147
sourcePath: "errors/MZ1011.html"
scope: "historical"
imported: true
---

[← Back to Error Reference](/docs/reference-errors-index-html/)

MZ1011 · Parse Error · ERROR

Unterminated Comment

A multi-line comment was opened but never closed.

## Cause

A block comment was started with /\* but the matching \*/ was not found before the end of the file.

## Examples

#### Example 1

**Problem:**

```text
/* This comment never ends
```

Missing closing \*/.

**Fix:**

Add the closing \*/ at the end of the comment.

## Hint

Multi-line comments support nesting. Each /\* must have a matching \*/.

## Suggestion

Add the missing \*/ at the end of the comment.

## Related

[MZ1010](/docs/reference-errors-mz1010-html/)

Copyright © 2026 crossberry-in.

[View on GitHub](https://github.com/crossberry-in/mozhi-doc)
