---
anchorTitles: {}
title: "MZ4001 - File Not Found - Mozhi Error Reference"
description: "Historical documentation; release-specific behavior · errors/MZ4001.html"
section: "Error reference"
icon: "help"
order: 170
sourcePath: "errors/MZ4001.html"
scope: "historical"
imported: true
---

[← Back to Error Reference](/docs/reference-errors-index-html/)

MZ4001 · I/O Error · ERROR

File Not Found

An attempt was made to open a file that does not exist.

## Cause

The file path specified in an open() call does not correspond to any file on the filesystem.

## Examples

#### Example 1

**Problem:**

```text
file = open(config.json)
```

config.json does not exist in the current directory.

**Fix:**

Check the file path, or handle the error with try/catch.

## Hint

Use absolute paths or check the working directory.

## Suggestion

Verify the file path, or handle the error with try/catch.

## Related

[MZ4002](/docs/reference-errors-mz4002-html/)

Copyright © 2026 crossberry-in.

[View on GitHub](https://github.com/crossberry-in/mozhi-doc)
