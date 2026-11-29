---
anchorTitles: {}
title: "MZ1015 - Expected Closing Parenthesis - Mozhi Error Reference"
description: "Historical documentation; release-specific behavior · errors/MZ1015.html"
section: "Error reference"
icon: "help"
order: 151
sourcePath: "errors/MZ1015.html"
scope: "historical"
imported: true
---

[← Back to Error Reference](/docs/reference-errors-index-html/)

MZ1015 · Parse Error · ERROR

Expected Closing Parenthesis

A closing parenthesis ) was expected but not found.

## Cause

An opening parenthesis was not matched with a closing one.

## Examples

#### Example 1

**Problem:**

```text
echo(hello
```

Missing ) at the end.

**Fix:**

Add the closing parenthesis ).

## Hint

Every ( must have a matching ).

## Suggestion

Add the missing ).

## Related

[MZ1014](/docs/reference-errors-mz1014-html/)

Copyright © 2026 crossberry-in.

[View on GitHub](https://github.com/crossberry-in/mozhi-doc)
