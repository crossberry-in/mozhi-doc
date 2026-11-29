---
anchorTitles: {}
title: "json"
description: "Historical documentation; release-specific behavior · mozhi-pkg/pkg/json/README.md"
section: "Package library"
icon: "code"
order: 225
sourcePath: "mozhi-pkg/pkg/json/README.md"
scope: "historical"
imported: true
---

JSON encoder/decoder helpers for Mozhi.

## Usage
```mozhi
import mod from "json"
echo(mod.json_string("hello"))
echo(mod.json_get("{\"name\":\"Mozhi\"}", "name"))
```
