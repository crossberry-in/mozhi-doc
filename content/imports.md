---
title: Imports and modules
description: Package imports, standard-library modules, and the native-compiler module boundary.
section: Development
icon: folders
order: 10
---
Imports let a program reuse code defined in another module or package. The interpreter shipped with the released CLI resolves installed packages and the standard-library modules today; the experimental native compiler does not establish imports yet.

## Shipped package imports

Once a package is installed with `mz i` (project-local `./.pkg/<name>` or global `~/.mozhi/packages`), three import forms work in the interpreter:

```text
import math                    # namespace: math.add(10, 20)
import math as m               # alias: m.add(10, 20)
from math import add, multiply # selective import of named functions
```

Resolution is deterministic: `./.pkg/<name>` first, then the other project-local roots, then the global package root, then the network registry as a last resort — so a local install shadows a global one, and any installed package shadows a standard-library module of the same name.

Only public symbols cross the package boundary. A `pub fn` is importable; a plain `fn` is private to its module, and importing it is a structured error (PKG011), not a silent success. The full workflow — sources, scopes, lock files, publishing — lives in the [package manager guide](/docs/package-manager/).

## Standard-library modules

The interpreter also ships the core native modules — `json`, `hash`, `fs`, `math`, `http`, `template` and `db` — imported the same way and documented in [understanding Mozhi code](/docs/understanding-coding/). Performance-critical pieces can ship as compiled MZX modules written in C or other languages; see [binary modules](/docs/binary-modules/).

## Native compiler status

The experimental native 3.11.0 toolchain does not currently establish support for imports. The native-toolchain roadmap lists imports among unsupported features. The design notes below describe goals for that toolchain; they are not executable guarantees for the current native compiler.

## Planned local imports

The intended design should allow a project to reference a module within its own source tree. The exact syntax, file extensions, export rules, and search paths must be specified and implemented before users rely on them.

A possible conceptual layout is:

```text
project/
├── src/
│   ├── main.mz
│   └── math.mz
└── mozhi.toml
```

## Module resolution requirements

A stable module system needs documented rules for:

- Relative local module paths.
- Package names and public module entry points.
- Dependency version and lock-file resolution.
- Duplicate module and cyclic dependency handling.
- Case sensitivity and supported file extensions.
- Visibility and exported symbols.
- Diagnostics that identify the importing file and failed resolution.

## Native compiler integration

Native import support must be implemented across parsing, semantic analysis, typed MIR, verification, module loading or linking, diagnostics, and tests. Unsupported imports should produce a clear error; the compiler must not silently fall back to another runtime.

## Related documentation

See [package manager](/docs/package-manager/) for the shipped Git package workflow and [native toolchain](/docs/native-toolchain/) for the currently documented compiler boundaries.
