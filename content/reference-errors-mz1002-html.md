---
anchorTitles: {}
title: "MZ1002 - Unexpected Token - Mozhi Error Reference"
description: "Historical documentation; release-specific behavior · errors/MZ1002.html"
section: "Error reference"
icon: "help"
order: 138
sourcePath: "errors/MZ1002.html"
scope: "historical"
imported: true
---

[← Back to Error Reference](/docs/reference-errors-index-html/)

MZ1002 · Parse Error · ERROR

Unexpected Token

The parser encountered a token that does not fit the expected grammar at this position.

## Cause

The source code contains a syntax error where a token appears in a position where the grammar does not allow it. This often happens with missing or extra punctuation, mismatched brackets, or incorrect keyword usage.

## Examples

#### Example 1

**Problem:**

```text
fn add(a, b) {
    return a + b
}
extra_token
```

An unexpected token appears at the top level.

**Fix:**

Remove the extra token or complete the expression.

## Hint

Check for missing or extra punctuation (braces, brackets, commas, semicolons).

## Suggestion

Review the line and column indicated in the error message.

## Related

[MZ1007](/docs/reference-errors-mz1007-html/) · [MZ1012](/docs/reference-errors-mz1012-html/) · [MZ1013](/docs/reference-errors-mz1013-html/)

Copyright © 2026 crossberry-in.

[View on GitHub](https://github.com/crossberry-in/mozhi-doc)
