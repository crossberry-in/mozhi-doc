---
anchorTitles: {}
title: "MZ3008 - Channel Closed - Mozhi Error Reference"
description: "Historical documentation; release-specific behavior · errors/MZ3008.html"
section: "Error reference"
icon: "help"
order: 169
sourcePath: "errors/MZ3008.html"
scope: "historical"
imported: true
---

[← Back to Error Reference](/docs/reference-errors-index-html/)

MZ3008 · Runtime Error · ERROR

Channel Closed

An attempt was made to send or receive on a closed channel.

## Cause

A channel was closed but code attempted to send or receive on it afterwards.

## Examples

#### Example 1

**Problem:**

```text
ch = channel()
close(ch)
send(ch, 42)
```

Sending to a closed channel.

**Fix:**

Check if the channel is closed before sending.

## Hint

Close channels only when no more values will be sent.

## Suggestion

Do not close channels that are still in use.

Copyright © 2026 crossberry-in.

[View on GitHub](https://github.com/crossberry-in/mozhi-doc)
