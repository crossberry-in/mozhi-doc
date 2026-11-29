---
anchorTitles: {}
title: "MZ4006 - Disk Full - Mozhi Error Reference"
description: "Historical documentation; release-specific behavior · errors/MZ4006.html"
section: "Error reference"
icon: "help"
order: 175
sourcePath: "errors/MZ4006.html"
scope: "historical"
imported: true
---

[← Back to Error Reference](/docs/reference-errors-index-html/)

MZ4006 · I/O Error · ERROR

Disk Full

A write operation failed because the disk has no available space.

## Cause

The filesystem where the write was attempted has zero free bytes.

## Examples

#### Example 1

**Problem:**

```text
file = open(large_file.bin, w)
write(file, big_data)
```

No disk space to write the data.

**Fix:**

Free up disk space or write to a different location.

## Hint

Check available disk space with df -h on Linux/macOS.

## Suggestion

Free up disk space, or write to a different volume.

Copyright © 2026 crossberry-in.

[View on GitHub](https://github.com/crossberry-in/mozhi-doc)
