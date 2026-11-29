---
anchorTitles: {}
title: "MZ4004 - Connection Refused - Mozhi Error Reference"
description: "Historical documentation; release-specific behavior · errors/MZ4004.html"
section: "Error reference"
icon: "help"
order: 173
sourcePath: "errors/MZ4004.html"
scope: "historical"
imported: true
---

[← Back to Error Reference](/docs/reference-errors-index-html/)

MZ4004 · I/O Error · ERROR

Connection Refused

A connection attempt was rejected by the remote host.

## Cause

The remote host is not listening on the specified port, or actively refused the connection.

## Examples

#### Example 1

**Problem:**

```text
conn = connect(localhost, 9999)
```

No server is listening on port 9999.

**Fix:**

Ensure the server is running on the correct port.

## Hint

Check that the server process is running and listening.

## Suggestion

Verify the host and port, and ensure the server is running.

## Related

[MZ4003](/docs/reference-errors-mz4003-html/)

Copyright © 2026 crossberry-in.

[View on GitHub](https://github.com/crossberry-in/mozhi-doc)
