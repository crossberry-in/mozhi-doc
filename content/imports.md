---
title: Imports and modules
description: Local modules, package imports, and the planned module resolver.
section: Development
icon: folders
order: 11
---
Imports let a program reuse code defined in another module or package. A complete import system requires coordinated language syntax, module resolution, compiler analysis, runtime or native linking, and diagnostics.

## Current native status

The experimental native 3.11.0 toolchain does not currently establish support for imports. The native-toolchain roadmap lists imports among unsupported features. The examples and workflows on this page describe design goals only; they are not executable guarantees for the current native compiler.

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

## Planned package imports

Package imports should resolve through declared dependencies rather than downloading code implicitly during compilation. A project should first add and pin a package source using the package manager, then import the package's documented public module.

Remote network access should not occur merely because a source file contains an import statement. Dependency resolution and fetching should be explicit, auditable operations.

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

See [package manager](/docs/package-manager/) for the planned Git package workflow and [native toolchain](/docs/native-toolchain/) for the currently documented compiler boundaries.
