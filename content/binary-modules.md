---
title: Binary modules (MZX)
description: Ship and install compiled library modules — any language, no compiler needed on the user side.
section: Development
icon: box
order: 12
---

An MZX package ships a **compiled library module** inside a verified container. The user installs the binary; no source checkout, no compiler, no build step on their machine:

```sh
mz install @crossberry-in/Mz-http
```

```js
import mz_http
let app = mz_http.create_server(8080)
mz_http.get(app, "/", "Hello from Mozhi")
mz_http.listen(app)
```

Modules can be written in C, C++, Rust, Go (cgo) or any language that can emit a shared library exposing three C symbols. The install lands exactly three files in `./.pkg/<name>/`: `mozhi.toml`, `<name>.mzx` and `metadata.json` — never your sources. For the full build-to-release walkthrough, read the [MZX build guide](/docs/mzx-build/).

## How it works

1. The developer compiles a platform shared library that implements the **MZX ABI v1** (`mzx_abi.h`): required `mz_module_init` (returns the export table) and `mz_value_free`; optional `mz_module_shutdown`.
2. `mz pkg build --format mzx` wraps the library into an **MZXL/1 container**: metadata JSON (name, module, declared exports), payload + container SHA-256, 64 MiB cap.
3. A GitHub Release attaches the `.mzx`, its `.sha256` sidecar and a `release-manifest.json`.
4. `mz install @user/repo` resolves the release, verifies checksum + identity + platform + ABI, and atomically installs the three files. `binary-only` installs never fall back to source and never execute anything at install time.

At import time the loader verifies the container again (checksums, ABI, platform, identity), then `dlopen`s the payload into a private 0700 cache and binds the declared exports as native functions. Duplicate imports initialize once.

![The MZX module pipeline from source to loaded module: write, build, publish, install with verification, private cache, dlopen at import](/images/mzx-pipeline.svg)

## Writing a module (C)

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

Values cross the ABI as tagged unions: null, int, float, string (UTF-8, NUL-terminated), bool, array, map and error. The runtime owns the argument tree; the module owns its return value and frees it with its own `mz_value_free`. Returning `MZ_VALUE_ERROR` propagates a Mozhi error to the caller. Copy `docs/templates/mzx_value_helpers.c` from the runtime repo for ready-made constructors.

## The manifest

```toml
[package]
name = "my-mod"
version = "1.0.0"
type = "library"

[release]
enabled = true
format = "mzx"
artifact = "my-mod.mzx"        # default asset (single-artifact releases)
install = "binary-only"
exclude_source = true

[release.platforms]            # per-platform artifacts (3.15.1+)
linux-x86_64 = "my-mod-linux-x86_64.mzx"     # 'mz install' downloads
linux-aarch64 = "my-mod-linux-aarch64.mzx"   # the entry for this machine

[build]
language = "c"
sources = ["module/*.c"]
include = ["sdk/include"]

[mzx]
module = "my_mod"          # import-facing name (no hyphens)
abi = "1"

[mzx.exports]
add = 2                    # name = arity ("variadic" = any count)
```

The identity rule: `mz_module_init` must report the **container identity** — the `[package]` name (`my-mod`), while imports use the `[mzx]` module name (`my_mod`; the resolver maps hyphens/underscores both ways).

## One-command builds

With a `[build]` section the whole pipeline is one command — the toolchain compiles and the runtime wraps:

```sh
mz pkg build --format mzx .
# compiled: [build] language c (single-command build)
# pkg build: my-mod 1.0.0 — MZX library container written
```

- Languages: `c`, `cpp` (`c++ -std=c++17`), `rust` (`cargo build --release`, cdylib picked from `target/release/`), `go` (`go build -buildmode=c-shared`) — or `build_command = [ ... ]`, an explicit argv for any other toolchain (Python, Zig, Fortran, ...).
- `sources` accepts single-star globs (`module/*.c`, sorted); `include` entries become `-I` flags; paths resolve inside the package (absolute paths are rejected at parse time).
- The toolchain runs via execvp — never a shell — with the package as its working directory, and **only** from `mz pkg build`. Installation never compiles anything.
- An existing `build/<name>.so` is reused; `--rebuild` forces recompilation. The produced file must be an ELF/Mach-O shared library; the written container is re-verified automatically.

Ship `mzx_abi.h` inside your repo (for example `sdk/include/`) so the build is self-contained.

## Multi-platform releases

The container records the platform triple it was built on (`linux-x86_64`,
`linux-aarch64`, ...), and the loader rejects foreign-platform payloads
with PKG013. Publish one artifact per platform and list them in
`[release.platforms]`; `mz install` picks the entry for the running
machine automatically — an aarch64 user gets the aarch64 build, never
the x86_64 one. Subtable form also works:
`[release.platforms.linux-aarch64] artifact = "my-mod-linux-aarch64.mzx"`.

If the table declares no entry for the installing machine and there is
no default artifact, the install aborts before any download (PKG013
lists exactly what IS published and the maintainer fix). The downloaded
container is still platform-verified against its own header at install
time.

The reusable release workflow builds on `ubuntu-latest` AND
`ubuntu-24.04-arm`, producing each platform's artifact natively with its
`.sha256` sidecar, and merges a `release-manifest.json` that lists every
platform. Two platforms that would publish the same filename fail the
release (one would silently overwrite the other).

## Releasing with GitHub Actions

The reusable workflow `crossberry-in/mozhi/.github/workflows/mzx-release.yml` runs the full pipeline with least-privilege permissions: validate manifest → detect the `[build]` language → compile → package (per-platform matrix: `ubuntu-latest` + `ubuntu-24.04-arm`) → verify identity/ABI without executing code → binary-only install + source-leak check → smoke tests → SHA-256 sidecar → merged `release-manifest.json` → publish the GitHub Release. A failure anywhere skips publishing.

## Verifying without running

```sh
mz pkg verify build/my-mod.mzx    # integrity only — no code execution
mz pkg inspect build/my-mod.mzx   # list declared exports
```

![Real output of mz pkg verify on a freshly built container: MZXL v1 ABI v2, platform match, payload SHA-256, exports, integrity verified without executing code](/images/term-pkg-verify.svg)

## Security model

A module executes native machine code with the full privileges of the `mz` process — the runtime verifies container checksums, ABI and platform compatibility, but cannot sandbox native code. Only install containers from sources you trust, and prefer checksum-verified releases.

## Troubleshooting

| Code | Meaning |
| --- | --- |
| PKG012 | container damaged/tampered (checksums, metadata, size cap) |
| PKG013 | built for another platform or ABI |
| PKG014 | container metadata and module identity disagree |
| PKG016 | SHA-256 sidecar mismatch / unsafe files in the tree |
| BLD001 | `[build]` toolchain failed or artifact not a shared library |

Every code links to a full page in the error reference at /errors/.
