---
anchorTitles: {}
title: "MZ4002 - Permission Denied - Mozhi Error Reference"
description: "Historical documentation; release-specific behavior · errors/MZ4002.html"
section: "Error reference"
icon: "help"
order: 171
sourcePath: "errors/MZ4002.html"
scope: "historical"
imported: true
---

[← Back to Error Reference](/docs/reference-errors-index-html/)

MZ4002 · I/O Error · ERROR

Permission Denied

The program does not have permission to access the specified file.

## Cause

The file exists but the program lacks read or write permissions for it.

## Examples

#### Example 1

**Problem:**

```text
file = open(/etc/shadow)
```

Permission denied.

**Fix:**

Run with appropriate permissions, or access a different file.

## Hint

Check file permissions with ls -la on Linux/macOS.

## Suggestion

Change file permissions, or run with appropriate privileges.

## Related

[MZ4001](/docs/reference-errors-mz4001-html/)

Copyright © 2026 crossberry-in.

[View on GitHub](https://github.com/crossberry-in/mozhi-doc)
