---
anchorTitles: {}
title: "MZ4005 - Timeout - Mozhi Error Reference"
description: "Historical documentation; release-specific behavior · errors/MZ4005.html"
section: "Error reference"
icon: "help"
order: 174
sourcePath: "errors/MZ4005.html"
scope: "historical"
imported: true
---

[← Back to Error Reference](/docs/reference-errors-index-html/)

MZ4005 · I/O Error · ERROR

Timeout

An operation did not complete within the allowed time limit.

## Cause

A network or I/O operation took longer than the configured timeout.

## Examples

#### Example 1

**Problem:**

```text
response = http.get(https://slow-server.com)
```

The server did not respond within the timeout.

**Fix:**

Increase the timeout or handle the error gracefully.

## Hint

Use timeouts for all network operations to avoid hanging.

## Suggestion

Increase the timeout, or handle the timeout gracefully.

## Related

[MZ4003](/docs/reference-errors-mz4003-html/)

Copyright © 2026 crossberry-in.

[View on GitHub](https://github.com/crossberry-in/mozhi-doc)
