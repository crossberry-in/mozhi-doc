---
title: Build MZX packages
description: From a shared library to a published, verified binary release — C first, then any language.
section: Development
icon: hammer
order: 13
---

This is the end-to-end walkthrough: turn a module written in C — or in any language that can emit a shared library — into a verified MZX container, publish it, and let users install it with one command. For the container format, the ABI surface and the security model, read [binary modules](/docs/binary-modules/) first; this page focuses on the build and release steps.

## The shape of the project

```text
my-mod/
├── mozhi.toml          # manifest: package + build + mzx + release sections
├── sdk/include/
│   └── mzx_abi.h       # the ABI header — ship it so the build is self-contained
├── module/
│   └── my_mod.c        # the module source
└── tests/
    └── module_test.sh  # smoke tests that run after install
```

The manifest needs four sections to make builds and installs work:

```toml
[package]
name = "my-mod"
version = "1.0.0"
type = "library"

[build]
language = "c"
sources = ["module/*.c"]
include = ["sdk/include"]

[mzx]
module = "my_mod"        # the import-facing name (no hyphens)
abi = "1"

[mzx.exports]
add = 2                  # name = arity; "variadic" = any count

[release]
enabled = true           # required once [mzx.exports] is declared
format = "mzx"
install = "binary-only"
```

The identity rule: `mz_module_init` must report the `[package]` name (`my-mod`), while Mozhi code imports the `[mzx]` module name (`my_mod`). The resolver maps hyphens and underscores both ways, but a mismatch between the container identity and the manifest is a PKG014 error.

## Implement the module (C)

A module exposes three C symbols — required `mz_module_init` (the export table) and `mz_value_free`, optional `mz_module_shutdown`:

```c
#include "mzx_abi.h"

static mz_value* add(const mz_value* args, size_t argc) {
    return mz_value_int_new(args->as.a.items[0]->as.i
                          + args->as.a.items[1]->as.i);
}

static const mz_export exports[] = { { "add", 2, add } };

const mz_module_desc* mz_module_init(void) {
    static const mz_module_desc desc = {
        "my-mod", "1.0.0", MZX_ABI_VERSION, 1, exports
    };
    return &desc;
}

void mz_value_free(mz_value* v) { /* your allocator's free */ }
```

The example calls the convenience constructors (`mz_value_int_new` and friends). They are declared in `mzx_abi.h` but defined in a small value-helpers C file — vendor it next to the header (the Mz-http package ships it as `module/mzx_value_helpers.c`) and compile it with your module.

Values cross the ABI as tagged unions — null, int, float, string, bool, array, map and error. The runtime owns the argument tree; your module owns its return value and frees it with its own `mz_value_free`. Returning `MZ_VALUE_ERROR` propagates a Mozhi error to the caller.

## Or implement it in another language

Anything that compiles to a shared library works. With a `[build]` section, the toolchain drives the compiler for you:

| Language | `[build] language` | What the toolchain runs |
| --- | --- | --- |
| C | `c` | The system C compiler over `sources` |
| C++ | `cpp` | `c++ -std=c++17` over `sources` |
| Rust | `rust` | `cargo build --release` — picks the cdylib from `target/release/` |
| Go | `go` | `go build -buildmode=c-shared` |
| Anything else | `build_command = [...]` | Your explicit argv, executed directly |

For a toolchain that is not listed — Zig, Fortran, anything — skip `language` and give an explicit command:

```toml
[build]
build_command = ["zig", "build-lib", "-dynamic", "-OReleaseFast",
                 "module/my_mod.zig", "-femit-bin=build/my-mod.so"]
```

Rules that keep builds safe and reproducible:

- `sources` accepts single-star globs (`module/*.c`, sorted); `include` entries become `-I` flags; paths resolve inside the package and absolute paths are rejected at parse time.
- The toolchain runs via `execvp` — never a shell — with the package directory as its working directory, and **only** from `mz pkg build`. Installing a package never compiles anything.
- The produced artifact must be an ELF or Mach-O shared library; anything else is a BLD001 error.
- An existing `build/<name>.so` is reused; pass `--rebuild` to force recompilation.

## Build the container

One command compiles and wraps:

```sh
mz pkg build --format mzx .
# compiled: [build] language c (single-command build)
# pkg build: my-mod 1.0.0 — MZX library container written
```

![Real output of mz pkg build on a small C module: single-command compile, container written, platform and exports listed](/images/term-pkg-build.svg)

The output is `build/my-mod.mzx`: an MZXL/1 container holding the metadata (name, module, declared exports), the compiled payload, and SHA-256 integrity for payload and container, capped at 64 MiB. A failed build never replaces the last good artifact — writes are atomic.

![Byte-level map of an MZXL/1 container: 160-byte header with platform triple, payload and container SHA-256 fields highlighted, then metadata JSON and the payload](/images/mzx-container.svg)

Without a `[build]` section, compile the shared library yourself and point the manifest at it — `mz pkg build --format mzx` still wraps and verifies it.

## Verify before publishing

```sh
mz pkg verify build/my-mod.mzx    # integrity only — no code execution
mz pkg inspect build/my-mod.mzx   # list the declared exports
```

`verify` re-checks checksums, metadata, the size cap and the identity match; `inspect` prints the export table your users will get. Both must pass before a release — the release pipeline refuses to publish otherwise.

## Release it

Declare the release in the manifest and let CI do the rest:

```toml
[release]
enabled = true
format = "mzx"
artifact = "my-mod.mzx"
install = "binary-only"
exclude_source = true

[release.platforms]                          # per-platform artifacts (3.15.1+)
linux-x86_64 = "my-mod-linux-x86_64.mzx"
linux-aarch64 = "my-mod-linux-aarch64.mzx"
```

The release pipeline is self-contained: vendor the release tools and the SDK header inside the package, and each CI leg downloads the checksum-verified prebuilt interpreter for its own architecture from the official releases. A cross-repo reusable workflow is deliberately avoided here — GitHub cannot resolve reusable-workflow calls into a private repository, so packages that called one got silent zero-job failures. Each platform leg runs the pipeline with least-privilege permissions:

1. validate the manifest, detect the `[build]` language;
2. compile on a per-platform matrix — `ubuntu-latest` (x86_64) and `ubuntu-24.04-arm` (aarch64), each producing its platform's artifact;
3. package each artifact, verify identity and ABI without executing any code;
4. run a binary-only install plus a source-leak check and your smoke tests;
5. write `.sha256` sidecars and merge a `release-manifest.json` listing every platform;
6. publish the GitHub Release.

A failure at any step skips publishing — a broken release never reaches users. Two platforms that would publish the same filename fail the build, because one artifact would silently overwrite the other.

## What users get

```sh
mz install @you/my-mod
```

The installer resolves the release, picks the artifact built for the installing machine (an aarch64 user gets the aarch64 build), verifies checksum, identity, platform and ABI, and installs exactly three files into `./.pkg/my-mod/`: `mozhi.toml`, `my-mod.mzx` and `metadata.json`. Binary-only installs never fall back to source and never execute anything at install time. At import time the loader verifies the container again before `dlopen`-ing it.

If the platform table declares no entry for the installing machine and there is no default artifact, the install aborts before any download — PKG013 lists what is published and the maintainer fix.

## Pre-flight checklist

| Step | Command | Expectation |
| --- | --- | --- |
| Module compiles | `mz pkg build --format mzx .` | container written, re-verified automatically |
| Integrity | `mz pkg verify build/my-mod.mzx` | passes without executing code |
| Exports | `mz pkg inspect build/my-mod.mzx` | matches your manifest `[mzx.exports]` |
| Manifest | `mozhi.toml` | `[release]` + `[release.platforms]` complete |
| CI | release workflow run | green on both platforms before the tag publishes |

## Troubleshooting

| Code | Meaning |
| --- | --- |
| PKG012 | container damaged or tampered (checksums, metadata, size cap) |
| PKG013 | built for another platform or ABI |
| PKG014 | container metadata and module identity disagree |
| PKG016 | SHA-256 sidecar mismatch or unsafe files in the tree |
| BLD001 | `[build]` toolchain failed, or the artifact is not a shared library |

Every code links to a full page in the [error reference](/docs/errors/) — `mz explain PKG013` explains the platform-mismatch case, for example.
