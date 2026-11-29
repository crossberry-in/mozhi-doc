---
anchorTitles: {}
title: "js-sdk"
description: "Historical documentation; release-specific behavior · mozhi-pkg/pkg/js-sdk/README.md"
section: "Package library"
icon: "code"
order: 224
sourcePath: "mozhi-pkg/pkg/js-sdk/README.md"
scope: "historical"
imported: true
---

JavaScript/NPM interoperability for Mozhi.

## Install

```bash
mzpkg install js-sdk
```

## Usage

```mozhi
import js { add } from "./math.js"

result = add(10, 20)
echo(result)  # 30
```

## Features

- Import any JS/Node.js module
- Import NPM packages
- ESM + CommonJS support
- Bidirectional value conversion
- Async/Promise support
- Callback support
- Error handling
- Object access with `this` binding

## Documentation

See [js-sdk.md](https://github.com/crossberry-in/mozhi-doc/blob/2cbfecc320e1f79b2818f9e8c5d7fe66bd1fb327/mozhi-pkg/js-sdk.md) for full documentation.

## Tests

```bash
node tests/run.js
```

44 tests, all passing.

## License

MIT
