---
title: Roadmap
description: Where we are, and where we’re heading.
section: Resources
icon: route
order: 16
---
The latest documented Mozhi release is **3.16.0**. The native capability details below describe the recorded experimental **3.11.0** baseline; they are not a verified feature inventory for 3.16.0 or a new release announcement. Check the release notes for changes after that baseline.

## Release cadence, recorded

The distribution side moved quickly across the 3.16.0 cycle — eight recorded releases in seven days, each with its own CHANGELOG entry:

![Release timeline from 3.13.0 to 3.16.0: public distribution, native backend, version unification, packages and MZX libraries, package repair, one-command builds, platform installs, MZX ABI v2](/images/release-timeline.svg)

The [CHANGELOG](https://github.com/crossberry-in/mozhi/blob/main/CHANGELOG.md) is the authoritative record; the sections below describe what each cycle set out to do.

## Current baseline

| Area | Recorded status |
| --- | --- |
| Native scalar compiler pipeline | Experimental implementation |
| Number, Bool, literal String | Limited implementation |
| Numeric functions | Limited implementation |
| Stdin source, checking, and build | Implemented |
| UTF-8 validation and 1 MiB limit | Implemented for stdin |
| ARM64 stdin execution | Verification pending |

## The 3.14.0 cycle

Three workstreams target the 3.14.0 release. Everything marked PLANNED is design work, not an available feature.

### Package manager and MZX library system — M1+M2 shipped in 3.14.0

A universal package layer around the existing module system and MZX 2.0 toolchain. Milestones M1 (package infrastructure) and M2 (source imports) shipped in [3.14.0](https://github.com/crossberry-in/mozhi-doc/releases/tag/v3.14.0), including the install scope model (`mz i <source>` for project-local `.pkg/` installs, `mz i -g` for global `~/.mozhi/packages` installs) and the auto-written `pkg.json` registries; see [package manager](/docs/package-manager/) for the full design and the honest boundary list.

| Workstream | Scope | Status |
| --- | --- | --- |
| Git installation | `mz i github:user/package`, tags, branches, commits, HTTPS URLs, local paths | Shipped in 3.14.0 |
| Install scopes + pkg.json | `<cwd>/.pkg/` local installs, `-g` global installs, auto-written `pkg.json` version registries | Shipped in 3.14.0 |
| Manifest and lock file | `mozhi.toml` package manifests and deterministic `mozhi.lock` resolution | Shipped in 3.14.0 |
| Package imports | `import pkg`, `import pkg as alias`, `from pkg import fn`, `pub fn` visibility | Shipped in 3.14.0 |
| Dependency engine | Recursive resolution, cycle detection, deduplication, conflict errors | Shipped in 3.14.0 |
| MZX libraries | `mz pkg build --format mzx` single-command builds (c/cpp/rust/go/build_command), binary-only installs of verified MZXL containers, `import` binding through ABI v1 | Shipped in 3.15.0; per-platform `[release.platforms]` artifacts + arm64 release leg in 3.15.1 |
| Portable builds | Executable MZX that bundles every dependency module for offline use | Planned |

### Graphics engine — PLANNED

The adopted specification phases target 3.14.0 through 3.16.0. Nothing described below is implemented; no graphics builtin is advertised before it runs in a published CLI.

| Phase | Scope | Target |
| --- | --- | --- |
| Phase 0 | Frame-sink host interface and scaffolding, no behavior change | 3.14.0-alpha.1 |
| Phase 1 | Terminal canvas, ASCII/Unicode block rendering, basic colors | 3.14.0-alpha.2 |
| Phase 2 | Truecolor/HEX, gradients, primitives, math helpers | 3.14.0-beta.1 |
| Phase 3 | Pixel Art Engine, Icon Creator, MZPIX/MZART/MZICON, PNG/BMP export | 3.14.0 |
| Phase 4 | Sprite engine and animation engine, GIF export | 3.15.0-alpha.1 |
| Phase 5 | CLI animation components, interactive editor, SVG | 3.15.0 |
| Phase 6 | Conversion pipelines and remaining exports | 3.16.0-alpha.1 |
| Phase 7 | Performance, ARM64, security hardening, documentation completion | 3.16.0 |

Explicit non-claims: no JPEG support, no Windows/macOS graphics support today, and no interactive editor before Phase 5.

### Error intelligence — in tree, targeting 3.14.0

The unified diagnostics engine is implemented in-tree and covered by tests: one central registry (SRC, TYP, IMP, BLD, RT, MEM, ABI, IO, USG families), per-code knowledge base, error IDs, the smart formatter, JSONL error history, `mz explain`, `mz check`, `mz doctor`, the safe auto-fix framework (`mz fix` previews only; `--apply` writes), and opt-in execution fuel (`RT002`). The per-code reference pages are live under [errors](/docs/errors/). LSP surfacing of unified codes is planned for 3.15.0.

## What comes next

1. Dynamic strings, arrays, objects, and null.
2. Deterministic modules and structured errors.
3. Safe standard-library foundations.
4. Capability-based filesystem, networking, and process access.
5. Compiler optimization and MZX compatibility work.
6. Reproducible distribution, developer tools, and broader platform validation.

These are plans, not available features or promised delivery dates.

## The acceptance bar

A feature is implemented only when the frontend, MIR, verifier, native lowering, runtime, diagnostics, documentation, and relevant tests agree. Platform claims need execution evidence.

There should be no silent interpreter, JavaScript, Python, or external compiler fallback for unsupported native constructs.

A future enters user documentation as an available feature only when a published CLI runs its syntax.

## Release policy

The roadmap does not authorize a version bump, package publication, or release. Always consult the [official releases](https://github.com/crossberry-in/mozhi-doc/releases) for actual distributable artifacts.
