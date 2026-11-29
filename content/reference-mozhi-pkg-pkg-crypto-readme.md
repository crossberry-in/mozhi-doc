---
anchorTitles: {}
title: "crypto"
description: "Historical documentation; release-specific behavior · mozhi-pkg/pkg/crypto/README.md"
section: "Package library"
icon: "code"
order: 219
sourcePath: "mozhi-pkg/pkg/crypto/README.md"
scope: "historical"
imported: true
---

Cryptography helpers for Mozhi: MD5, SHA-256, base64, UUID.

## Usage
```mozhi
import mod from "crypto"
echo(mod.sha256("hello"))
echo(mod.uuid())
echo(mod.base64_encode("Mozhi"))
```
