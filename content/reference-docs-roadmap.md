---
anchorTitles: {}
title: "Mozhi 3.11.0 — Development Roadmap"
description: "Recorded native 3.11.0 scope and plans · docs/ROADMAP.md"
section: "Native 3.11 reference"
icon: "route"
order: 114
sourcePath: "docs/ROADMAP.md"
scope: "native-3.11"
imported: true
---

**Current version:** 3.11.0  
**Last reviewed:** 2026-11-29  
**Status:** Experimental native toolchain  
**Detailed plan:** [Future Language & Platform Plan](/docs/reference-docs-future-3-11/)

> This roadmap separates verified implementation from future plans. Planned features are not currently available merely because they appear here. The Mozhi version remains **3.11.0**; no future version number or release date is promised.

## Current verified baseline

| Area | Status | Verified scope |
|---|---|---|
| Native compiler pipeline | Implemented (experimental) | Scalar source through compiler, MIR, verifier and native execution |
| Scalar values | Implemented (limited) | Number, Bool and literal String |
| Numeric functions | Implemented (limited) | Numeric function support in the native pipeline |
| Stdin source | Implemented | `mz -`, heredoc, pipe, and input redirection |
| Stdin checking | Implemented | `mz check -` |
| Stdin build | Implemented | `mz build - -o output.mzx` |
| Stdin safety | Implemented | Strict UTF-8 validation and 1 MiB source limit |
| MZX / standalone | Existing support; compatibility guarded | Preserve current format and ABI unless explicitly versioned |
| ARM64 for stdin phase | Not yet verified | CI steps were added; execution evidence is pending |

The stdin phase's reported validation: 21 stdin tests, 26 native integration tests, 44 Rust workspace tests (one existing ignored), offline docs/examples checks, standalone and packaging regressions, and a 1,000-case mutation smoke test. See the development report in the source project when it is made public and verified. These figures are historical test evidence, not a guarantee for every platform or later commit.

## Not yet supported by the native 3.11 pipeline

The following must not be advertised as working native 3.11 features until implemented and tested end-to-end:

- Dynamic strings and interpolation
- General arrays and mutation
- Objects/maps and key/value mutation
- First-class null
- Imports and multi-module builds
- Exceptions and stack unwinding
- General filesystem and path APIs
- Environment access and subprocess execution
- HTTP, JSON, Base64, crypto and other host libraries
- General-purpose shell scripting

Older interpreter releases or legacy documentation may describe similarly named capabilities. They do not prove support in the experimental native 3.11 toolchain.

## Forward roadmap

| Phase | Focus | Priority | Status |
|---|---|---|---|
| 1 | Native stdin scripting and scalar baseline | Critical | Implemented; ARM64 verification pending |
| 2 | Dynamic values: strings, arrays, objects, null | Critical | Planned |
| 3 | Modules, imports and structured errors | High | Planned |
| 4 | Safe standard-library foundations | High | Planned |
| 5 | Capability-based filesystem, network and process access | Critical | Research |
| 6 | MIR optimization, JIT/AOT and compiler quality | Critical | Planned |
| 7 | MZX format specification and runtime ABI | Critical | Research |
| 8 | Package registry, reproducible distribution and npm binaries | High | Planned |
| 9 | LSP, debugger, formatter, profiler and documentation tools | Medium | Planned |
| 10 | Fuzzing, property tests, cross-architecture CI and benchmarks | Critical | Ongoing |
| 11 | Linux, ARM64, Termux, macOS, Windows and WASM validation | High | Platform-dependent research |
| 12 | Sandboxing, supply-chain security and release hardening | Critical | Planned |

## Implementation sequence

1. Freeze and document the current scalar + stdin behavior.
2. Design dynamic value representation, ownership and resource limits.
3. Implement dynamic strings end-to-end.
4. Implement arrays end-to-end.
5. Implement objects/maps end-to-end.
6. Add null and finalize type/equality semantics.
7. Stabilize MIR verifier and MZX feature compatibility.
8. Implement deterministic module/import resolution.
9. Define structured errors and exception semantics.
10. Introduce deny-by-default host capabilities.
11. Add standard-library APIs incrementally.
12. Expand compiler optimization, package ecosystem and developer tools.

## Required acceptance gate for every feature

A feature is **Implemented** only when all applicable layers are complete:

- Syntax, parser and semantic/type checking.
- Typed MIR representation and verifier invariants.
- Native lowering, runtime ABI and execution.
- MZX serialization/loading compatibility, where applicable.
- Diagnostics and unsupported-feature behavior.
- Positive, negative, boundary, malformed-input and regression tests.
- Resource limits and security review.
- Documentation, examples and CLI help.
- Benchmarks for performance-sensitive changes.
- Platform evidence for every platform claimed as supported.

No silent interpreter, JavaScript, Python or external compiler fallback is permitted. Unsupported constructs must fail clearly and safely.

## Long-term research

Self-hosting compiler, stable plugin ABI, GUI toolkit, database ecosystem, embedded runtime, WebAssembly target, official package registry, IDE and continuous benchmark dashboard. These are exploratory goals with no committed dates.

## Version and release policy

- Keep the current version at **3.11.0**.
- Do not introduce a version bump in documentation without explicit maintainer approval.
- Roadmap status is not a release announcement.
- npm publishing, GitHub releases, default-branch merges and website deployment require separate approval.
- Do not claim a feature, platform, security property or benchmark result without reproducible evidence.

For design details, acceptance criteria, security constraints and the feature proposal template, see [FUTURE_3_11.md](/docs/reference-docs-future-3-11/).
