---
title: Package manager
description: Package sources, Git-based installation, and package publishing workflow.
section: Development
icon: package
order: 10
---
Mozhi package management is being developed as a layer around the language's module system. The documentation distinguishes the desired workflow from commands that are already present in a released CLI.

## Current status

The experimental native 3.11.0 toolchain does not yet establish a complete package manager or Git package installer. Do not assume that `mz install`, `mz pkg add`, or remote package imports work in every Mozhi distribution. Check the CLI help and release notes for the exact version installed.

The historical interpreter and the experimental native compiler are separate execution environments. Package-manager support must be implemented and tested for each target before it is advertised as available.

## Intended package workflow

The planned workflow is:

1. Create a package from an official Mozhi package template.
2. Add a package source by Git repository URL.
3. Resolve a version using a release tag or an explicitly pinned commit.
4. Fetch the source into a local package cache.
5. Validate the package manifest and file layout.
6. Make the package available to the compiler's module resolver.
7. Build and run the project using the selected execution engine.

This describes the target design, not a claim that these commands are currently implemented.

## Git source and version rules

A future Git package source should support:

- A repository URL supplied by the project author.
- An explicit tag or version, rather than silently tracking a moving branch.
- An optional commit SHA for reproducible builds.
- A package manifest that declares its name, version, entry point, and dependencies.
- A lock file recording the exact resolved source revision.
- Clear errors for missing tags, invalid manifests, unavailable repositories, and dependency conflicts.

Package installation must never execute arbitrary repository scripts as part of fetching or resolving a package.

## Suggested project layout

A package template may use a structure like this:

```text
my-project/
├── mozhi.toml
├── mozhi.lock
├── src/
│   └── main.mz
└── packages/
```

The manifest and lock-file names are a proposed convention until the package manager specification is finalized.

## Security and reproducibility

A production package manager should:

- Pin remote dependencies to immutable commits.
- Verify downloaded content before use.
- Keep package cache entries isolated by source and revision.
- Reject path traversal and unsafe archive entries.
- Avoid running install hooks by default.
- Record dependency provenance for inspection.
- Provide a clear update operation rather than silently changing pinned versions.

## Related documentation

Read [imports and modules](/docs/imports/) for the planned language-level module interface, and [installation](/docs/installation/) for installing a Mozhi distribution.
