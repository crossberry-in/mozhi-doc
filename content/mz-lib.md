---
title: mz lib
description: Discover, inspect, verify, and install community packages for the Mozhi language.
section: Development
icon: package
order: 12
---

[mz lib](https://mzlib.vercel.app/) is the package discovery directory for the **Mozhi** programming language. It provides a central place to browse community packages, inspect their metadata, and open the source repository before installing.

## What you can find

Package listings provide the information needed to evaluate a dependency:

- Package name and version.
- Description and author.
- Category.
- Source GitHub repository.
- Verification status.

Use [Explore](https://mzlib.vercel.app/#explore) to discover packages and [Packages](https://mzlib.vercel.app/#packages) to browse the catalog. The [About page](https://mzlib.vercel.app/about) explains the directory and its listing rules.

## Verification labels

Listings distinguish repository-checked packages from illustrative examples:

- **Verified** — mz lib checked the public GitHub repository, read and parsed its package manifest, validated the declared package name and semantic version, and confirmed that the referenced entry point or MZX release artifact exists.
- **Sample** — an example of a package structure, not a published package. Sample entries are not counted as verified packages.

A verification label describes the checks performed by the directory; you should still review the repository and package contents before installing.

## Package manifests

A listed package points to a public GitHub repository containing a Mozhi package manifest (`mozhi.toml` or `mz.toml`). The manifest identifies the package and provides its metadata and entry point. Check the repository for the current manifest, source files, releases, and platform-specific MZX artifacts.

## Install a package

Use the Mozhi CLI to install from the package repository. For example:

```sh
mz i github:mozhi-cb/mz-http
```

You can also install a package directly from its GitHub repository using the package source syntax documented in the [package manager guide](/docs/package-manager/). A directory listing is for discovery; installation is performed by the `mz` toolchain.

## Ecosystem links

- [mz lib — package directory](https://mzlib.vercel.app/)
- [Browse packages](https://mzlib.vercel.app/#packages)
- [Mozhi documentation](https://mozhi-doc.mozhicb.workers.dev/)
- [mz-lib — official package library repository](https://github.com/mz-lib)
- [mozhi-cb — community tooling and packages](https://github.com/mozhi-cb)

## Safe package review

Before installing a dependency:

1. Open its GitHub repository from the listing.
2. Read the manifest and inspect the source code.
3. Check the release/tag and MZX artifact details when provided.
4. Confirm that the package is compatible with your installed Mozhi version and target platform.

See [Package manager](/docs/package-manager/) for install scopes, package sources, manifests, imports, and publishing.
