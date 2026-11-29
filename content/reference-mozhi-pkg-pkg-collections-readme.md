---
anchorTitles: {}
title: "collections"
description: "Historical documentation; release-specific behavior · mozhi-pkg/pkg/collections/README.md"
section: "Package library"
icon: "code"
order: 218
sourcePath: "mozhi-pkg/pkg/collections/README.md"
scope: "historical"
imported: true
---

Array operations for Mozhi: sort, reverse, sum, min, max, mean, slice, concat, range.

## Usage
```mozhi
import mod from "collections"
nums = [3, 1, 4, 1, 5, 9, 2, 6]
echo(mod.sort(nums))
echo(mod.sum(nums))
echo(mod.max(nums))
echo(mod.range(0, 10))
```
