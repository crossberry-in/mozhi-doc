---
anchorTitles: {}
title: "MZ2001 - Type Inference Failure - Mozhi Error Reference"
description: "Historical documentation; release-specific behavior · errors/MZ2001.html"
section: "Error reference"
icon: "help"
order: 152
sourcePath: "errors/MZ2001.html"
scope: "historical"
imported: true
---

[← Back to Error Reference](/docs/reference-errors-index-html/)

MZ2001 · Type Error · ERROR

Type Inference Failure

The compiler could not infer the type of an expression from its context.

## Cause

Type inference requires enough information to determine the type. If an expression is too ambiguous (e.g., an empty array with no context), the compiler cannot infer the type.

## Examples

#### Example 1

**Problem:**

```text
empty = []
```

Cannot infer the element type of an empty array.

**Fix:**

Provide a type annotation: empty: [int] = []

## Hint

Add an explicit type annotation when the type cannot be inferred.

## Suggestion

Annotate the variable with the expected type.

Copyright © 2026 crossberry-in.

[View on GitHub](https://github.com/crossberry-in/mozhi-doc)
