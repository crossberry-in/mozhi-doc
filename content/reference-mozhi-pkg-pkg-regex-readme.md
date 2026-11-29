---
anchorTitles: {}
title: "regex"
description: "Historical documentation; release-specific behavior · mozhi-pkg/pkg/regex/README.md"
section: "Package library"
icon: "code"
order: 232
sourcePath: "mozhi-pkg/pkg/regex/README.md"
scope: "historical"
imported: true
---

Regular expression helpers for Mozhi. Uses grep/sed under the hood.

## Usage
```mozhi
import mod from "regex"
echo(mod.is_email("user@example.com"))
echo(mod.replace_all("hello world", " ", "_"))
```
