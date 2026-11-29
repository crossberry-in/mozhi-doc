---
anchorTitles: {}
title: "MZ1006 - Return Outside Function - Mozhi Error Reference"
description: "Historical documentation; release-specific behavior · errors/MZ1006.html"
section: "Error reference"
icon: "help"
order: 142
sourcePath: "errors/MZ1006.html"
scope: "historical"
imported: true
---

[← Back to Error Reference](/docs/reference-errors-index-html/)

MZ1006 · Parse Error · ERROR

Return Outside Function

The return statement was used outside of a function body.

## Cause

The return statement can only appear inside a function.

## Examples

#### Example 1

**Problem:**

```text
x = 10
return x
```

return is used at the top level.

**Fix:**

Wrap the code in a function, or remove the return statement.

## Hint

return exits a function and optionally returns a value.

## Suggestion

Remove the return, or wrap the code in a function.

## Related

[MZ1005](/docs/reference-errors-mz1005-html/)

Copyright © 2026 crossberry-in.

[View on GitHub](https://github.com/crossberry-in/mozhi-doc)
