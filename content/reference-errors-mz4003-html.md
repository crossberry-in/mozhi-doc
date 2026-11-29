---
anchorTitles: {}
title: "MZ4003 - Network Error - Mozhi Error Reference"
description: "Historical documentation; release-specific behavior · errors/MZ4003.html"
section: "Error reference"
icon: "help"
order: 172
sourcePath: "errors/MZ4003.html"
scope: "historical"
imported: true
---

[← Back to Error Reference](/docs/reference-errors-index-html/)

MZ4003 · I/O Error · ERROR

Network Error

A network operation failed.

## Cause

A network request failed due to DNS resolution failure, connection reset, timeout, or other network issue.

## Examples

#### Example 1

**Problem:**

```text
response = http.get(https://example.com)
```

Network unreachable or DNS failure.

**Fix:**

Use try/catch and retry logic for transient failures.

## Hint

Network errors are often transient. Consider retrying.

## Suggestion

Use try/catch, and implement retry logic.

## Related

[MZ4004](/docs/reference-errors-mz4004-html/) · [MZ4005](/docs/reference-errors-mz4005-html/)

Copyright © 2026 crossberry-in.

[View on GitHub](https://github.com/crossberry-in/mozhi-doc)
