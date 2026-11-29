---
anchorTitles: {}
title: "Mozhi 3.11.0 — Future Language & Platform Plan"
description: "Recorded native 3.11.0 scope and plans · docs/FUTURE_3_11.md"
section: "Native 3.11 reference"
icon: "route"
order: 113
sourcePath: "docs/FUTURE_3_11.md"
scope: "native-3.11"
imported: true
---

**Current version:** 3.11.0  
**Document type:** Forward-looking design and implementation plan  
**Status:** Planning; features below are not claims of implementation  
**Compatibility rule:** Keep the product version at 3.11.0 unless the maintainer explicitly authorizes a version change.

## Purpose

This document describes the intended evolution of Mozhi from the experimental native scalar toolchain into a practical, secure, general-purpose native scripting language. It is a plan, not a release announcement. A feature becomes **Implemented** only after its implementation, tests, documentation, and supported-platform evidence exist.

## Current verified baseline

The current 3.11.0 native pipeline is experimental and supports a limited scalar language: Number, Bool, literal String, numeric functions, and scalar MIR instructions. Native stdin scripting is implemented through the existing compiler, MIR, verifier, and native JIT path.

Supported stdin workflows include:

```sh
mz - <<'MZ'
echo("Hello from Mozhi")
let x = 100
echo(x * 2)
MZ

cat program.mz | mz -
mz - < program.mz
mz check - < program.mz
mz build - -o program.mzx < program.mz
```

The stdin implementation has strict UTF-8 validation and a shared 1 MiB source limit. The reported validation for that phase was 21 stdin integration tests, 26 native integration tests, 44 Rust workspace tests (one existing ignored), offline docs/examples checks, standalone and packaging regressions, and a 1,000-case mutation smoke test. Those results describe the reported development environment; ARM64 execution remains unverified for that phase.

The current implementation does **not** establish support for general arrays, objects, null, dynamic strings, imports, exceptions, subprocesses, HTTP, JSON, Base64, or general filesystem APIs in the native 3.11 pipeline. Do not infer these features from legacy Mozhi documentation for earlier interpreter lines.

## Status vocabulary

- **Implemented** — merged implementation and passing relevant tests on the claimed platform.
- **In progress** — active implementation exists, but acceptance criteria are incomplete.
- **Research** — design and trade-offs are being investigated; no support promise.
- **Planned** — accepted future work with no implementation claim.
- **Blocked** — dependency, security, portability, or design issue prevents progress.
- **Deferred** — intentionally postponed.

Every feature table in release-facing documentation must use this vocabulary. Do not publish guessed completion percentages or target dates.

## Guiding architecture

1. **One native execution model.** Source must flow through lexer/parser, semantic analysis, typed MIR, verifier, lowering, and native code generation/runtime.
2. **No hidden interpreter fallback.** Unsupported constructs produce a clear compile-time diagnostic; they must not silently switch to JavaScript, Python, a VM, or an external compiler.
3. **MIR is the semantic contract.** New values and operations require explicit MIR representation, verifier rules, lowering, runtime ABI behavior, and serialization rules where relevant.
4. **MZX compatibility.** Define format versioning, feature requirements, bounds checks, and forward/backward compatibility before adding serialized instructions or types.
5. **Security by construction.** Resource budgets, checked arithmetic, bounds checks, allocation limits, and explicit host capabilities are part of feature design—not follow-up patches.
6. **Reproducible evidence.** Tests and benchmarks must record architecture, OS, compiler/toolchain, build mode, and exact command.
7. **Keep 3.11.0 unchanged.** Work described here is future scope within the requested 3.11.0 line; do not create a 3.12/13.12 or other version bump without explicit approval.

## Phase 2 — Dynamic values and core collections

**Status:** Planned  
**Priority:** Critical  
**Goal:** Add the minimum data model needed for useful scripting.

### Dynamic strings
- Runtime string values with explicit ownership/lifetime rules.
- Concatenation, interpolation/formatting, equality, indexing policy, and UTF-8-safe length/slicing semantics.
- Avoid quadratic concatenation; define builder/buffer strategy.
- Define maximum string size and allocation failure behavior.

### Arrays
- Array literals, typed/dynamic element policy, indexing, mutation, length, append/pop.
- Bounds checks and deterministic errors.
- Iteration semantics and mutation-during-iteration rules.
- Capacity growth and overflow-safe allocation.

### Objects / maps
- Object literals and key/value access.
- Key type policy, equality/hash semantics, insertion-order guarantees (explicitly choose and document).
- Missing-key behavior, mutation, iteration, and serialization policy.
- Protect against pathological hash behavior and excessive allocations.

### Null and value model
- Add a first-class null value only with complete type/verifier/runtime support.
- Specify truthiness (prefer explicit Boolean conditions), equality, optional access, and null propagation.
- Define a stable tagged-value representation or equivalent ABI contract.
- Ensure every MIR operation rejects invalid type combinations before native execution.

### Acceptance criteria
- Frontend, type checker, MIR, verifier, MZX, native lowering, runtime, diagnostics and tests all agree.
- Positive and negative tests for every operation, including overflow, invalid types, bounds, malformed MZX and allocation limits.
- No silent fallback; old MZX fixtures remain readable or fail with a documented compatibility diagnostic.
- Benchmarks include allocation-heavy and collection-heavy workloads, with correctness checks.

## Phase 3 — Modules and errors

**Status:** Planned  
**Priority:** High

### Imports and modules
- Define module syntax and module identity before implementation.
- Deterministic local module resolution; explicit search paths; cycle detection.
- Export visibility and namespace rules.
- Package dependencies resolved from lockfiles; no arbitrary network fetch during compilation.
- Module cache invalidation based on content and compiler/ABI identity.
- Reject path traversal and ambiguous module shadowing.

### Error handling
- Structured compile-time and runtime diagnostics with stable error codes.
- Define recoverable result values versus language-level exceptions.
- If exceptions are adopted, specify stack unwinding, cleanup/finalization, native ABI, and interaction with fuel limits.
- Never let an unhandled runtime error corrupt process state.

### Acceptance criteria
- Multi-file builds are deterministic and reproducible.
- Import cycles, missing exports, duplicate symbols, malformed modules and runtime failures have tests.
- MZX records module/dependency metadata safely.

## Phase 4 — Standard library foundations

**Status:** Planned  
**Priority:** High  
**Principle:** APIs are introduced only when the native runtime can execute them safely. Library names below are proposed namespaces, not promises that they already exist.

| Proposed module | Future scope | Security requirements |
|---|---|---|
| `std.string` | UTF-8 operations, formatting, builders | size limits, valid UTF-8 |
| `std.array` | collection algorithms, iteration | bounds and allocation limits |
| `std.map` | maps and sets | hash safety, deterministic semantics |
| `std.math` | numeric functions and constants | defined overflow/NaN behavior |
| `std.json` | parse, encode, streaming | depth, token and byte limits |
| `std.base64` | encode/decode | input/output caps |
| `std.path` | path join, normalize, inspect | traversal-safe operations |
| `std.fs` | read/write/list/create/rename | capability-scoped roots |
| `std.env` | environment access | explicit allowlist/capability |
| `std.time` | monotonic clock, duration, timers | overflow-safe durations |
| `std.random` | seeded PRNG and secure randomness | distinguish security-grade entropy |
| `std.process` | subprocesses, arguments, exit status | disabled by default; explicit capability |
| `std.http` | HTTP client | TLS verification, timeout and byte limits |
| `std.crypto` | hashes, HMAC, secure primitives | vetted implementations; no custom crypto |

Additional future modules may include CSV, TOML, XML, compression, archives, UUID, database drivers and logging after core value and I/O contracts stabilize.

## Phase 5 — Host capabilities and automation

**Status:** Research  
**Priority:** High

- Capability model for filesystem, network, environment, clock, randomness and subprocess access.
- Deny-by-default execution profile with explicit grants.
- Filesystem roots, symlink policy, canonicalization and race-resistant operations.
- Network host/port policy, DNS rebinding considerations, TLS verification and request timeouts.
- Subprocess executable allowlists, argument-array invocation (never implicit shell interpolation), working-directory controls, environment filtering, output caps, timeout and process-tree termination.
- No shell command execution unless a program explicitly receives the shell capability.
- Audit-friendly permission errors and optional operation tracing.

## Phase 6 — Native compiler and optimization

**Status:** Planned  
**Priority:** Critical

- Typed MIR with explicit effects, ownership/lifetime rules and source locations.
- Verifier invariants for control flow, types, stack/register state, memory access and calls.
- Constant folding and propagation with defined numeric semantics.
- Dead-code elimination and control-flow simplification.
- Inlining guided by code-size and compile-time budgets.
- Register allocation and calling-convention validation.
- Incremental compilation with content-addressed cache keys.
- AOT output, relocation/linking policy and reproducible builds.
- Lazy JIT policy, code cache limits, executable-memory policy and safe invalidation.
- Debug metadata and source-level diagnostics.

Optimization must preserve observable behavior. Every pass needs verifier runs and differential correctness tests against the unoptimized native pipeline.

## Phase 7 — MZX binary format and runtime ABI

**Status:** Research  
**Priority:** Critical

- Document magic, format version, target architecture, endianness, section table and required feature flags.
- Validate all offsets, lengths, alignment, counts, integer arithmetic and section overlap before allocation or execution.
- Reject unknown mandatory flags and unsupported instructions safely.
- Define code/data/relocation/debug sections and integrity strategy.
- Specify runtime ABI, symbol visibility, calling convention, stack alignment and panic/error behavior.
- Define compatibility matrix and migration tooling before changing the format.
- Fuzz malformed headers, sections, relocations, metadata and truncated files.
- Never treat a binary's self-declared metadata as trusted.

## Phase 8 — Package and distribution ecosystem

**Status:** Planned  
**Priority:** High

- Reproducible package manifests and lockfiles.
- Semantic version constraints, deterministic resolution and conflict diagnostics.
- Registry metadata schema, immutable version artifacts and checksums.
- Signed package metadata/artifacts and verification before installation.
- Cache integrity, offline installation and mirror fallback policy.
- Private registries and authenticated publishing.
- npm distribution of prebuilt Mozhi executables where supported; no requirement for users to inspect or execute JavaScript source as the language runtime.
- Platform/architecture detection, checksum/signature validation, atomic install/upgrade and rollback.
- SBOM, provenance and release artifact verification.

## Phase 9 — Developer experience

**Status:** Planned  
**Priority:** Medium

- REPL with multiline input and consistent compiler semantics.
- Formatter and linter aligned with the actual 3.11 grammar.
- LSP: diagnostics, completion, hover, definition, references and rename.
- Debugger with breakpoints, stepping, locals and stack traces.
- Profiler for CPU, allocations and JIT activity.
- Documentation generator based on source declarations.
- Editor support for VS Code, Vim/Neovim and JetBrains through LSP.
- Clear feature/version compatibility in CLI help and online docs.

## Phase 10 — Testing, quality and performance

**Status:** In progress as an ongoing engineering requirement

- Unit tests for lexer, parser, type checker, MIR, verifier, lowering and runtime.
- End-to-end tests for source, stdin, MZX and standalone binaries.
- Negative tests for unsupported syntax and malformed inputs.
- Property tests and fuzzing for parser, verifier, MZX loader and runtime boundaries.
- Sanitizer runs where supported.
- Differential tests between optimization levels and JIT/AOT outputs.
- Cross-architecture CI: x86_64 and ARM64 at minimum; add macOS and Windows only after toolchain support is verified.
- Benchmarks must include startup-inclusive and steady-state results, medians, variance, exact hardware and correctness checks.
- No performance claim without reproducible benchmark artifacts.

## Phase 11 — Cross-platform support

**Status:** Research / platform-dependent

Target platforms to validate independently:
- Linux x86_64
- Linux ARM64 (aarch64)
- Android Termux ARM64, subject to toolchain and system-call constraints
- macOS Apple Silicon and Intel, subject to native backend support
- Windows x86_64, subject to object format/linker/runtime support
- WebAssembly only after a defined host capability model and runtime target exist

A platform is supported only after build, test, package/install, stdin, MZX and standalone execution checks pass on that platform. Do not copy legacy platform badges into the 3.11 native toolchain without evidence.

## Phase 12 — Security and release engineering

**Status:** Planned  
**Priority:** Critical

- Deny-by-default host capabilities and explicit permission grants.
- Source, AST, MIR, MZX, string, collection, recursion, stack, fuel and output limits.
- Checked arithmetic and bounds validation at trust boundaries.
- Safe executable-memory handling for JIT; W^X policy where supported.
- Hardened binary loader and fuzzing.
- Dependency pinning, package signatures, checksums and provenance.
- Reproducible release builds, SBOM and vulnerability response process.
- Security regression suite and documented threat model.
- No claims of sandboxing or source secrecy without a defined and tested security boundary.

## Long-term research

These are exploratory goals, not committed delivery dates:
- Self-hosting compiler written in Mozhi.
- Stable native library/plugin ABI.
- GUI toolkit and desktop/mobile application framework.
- Database drivers and embedded runtime.
- WebAssembly target.
- Official package registry and community package ecosystem.
- IDE and interactive visual debugger.
- Continuous benchmark and compatibility dashboard.

## Recommended implementation order

1. Freeze and document the 3.11.0 scalar + stdin baseline.
2. Design dynamic value representation and ownership.
3. Implement dynamic strings end-to-end.
4. Implement arrays end-to-end.
5. Implement objects/maps end-to-end.
6. Add null and finalize type/equality semantics.
7. Stabilize MIR verifier and MZX feature/version handling.
8. Add module/import support.
9. Add structured errors and choose exception semantics.
10. Introduce capability-based host I/O.
11. Add standard-library modules incrementally.
12. Expand AOT/JIT optimization, packages and developer tooling.

## Feature proposal template

Every new proposal should state:
- User-facing syntax and examples.
- Type and runtime semantics.
- Frontend, MIR, verifier, MZX, backend and runtime impact.
- Memory ownership, allocation and resource limits.
- Security/capability requirements.
- Compatibility and migration behavior.
- Positive, negative, fuzz and cross-platform tests.
- Benchmarks and acceptance thresholds.
- Documentation and CLI/help updates.

## Release and publication policy

This roadmap does not authorize a release, version bump, npm publish, GitHub release, default-branch merge or deployment. Those actions require separate maintainer approval. Keep the version at **3.11.0** until explicitly changed.
