---
anchorTitles: {}
title: "Changelog"
description: "Historical documentation; release-specific behavior · CHANGELOG.md"
section: "Legacy guides & tooling"
icon: "book"
order: 100
sourcePath: "CHANGELOG.md"
scope: "historical"
imported: true
---

## [Unreleased]

### Added
- Native executable build documentation: `docs/BUILD.md` covers
  `mozhi.toml` build settings, `mz build`, `mz run`, supported native
  compiler features, and current limitations.
- Native build documentation now covers mode overrides (`--mode`, `--debug`, `-o`),
  package archive installation, installed binary paths, source-checkout builds,
  and interpreter/Rust/package test commands.
- Package manager documentation covers `mz install`, NxMirror version selection,
  GitHub release packages, local archives/source directories, `mz list`, and
  `mz uninstall`.
- Added `docs/APP_GUIDE.md` for the `mz app new/build/install/open/home` lifecycle.
- README links to the native build and app guides; usage guide links to native builds.

---


All notable changes to the Mozhi programming language will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [3.7.0] — 2026-10-26 — Runtime stability, networking & performance

### Added (language)
- Default parameter values and `...rest` variadic parameters
  (semantics documented on the new `v35.html` page).
- Safe navigation `?.` and lazy null coalescing `??`.
- String method aliases: `to_lower`/`to_lowercase`, `to_upper`/`to_uppercase`,
  `length`.
- Error code `RUNTIME010` (wrong number of arguments) — `errors/` regenerated
  (27 code pages).

### Changed (runtime)
- Integers are 64-bit; `+`/`-`/`*` overflow promotes to float; integral
  floats print with an explicit `.0`.
- `http.get/post/request` return the recoverable
  `{ ok, status, error, body, headers }` schema; `method` defaults to
  `GET`; `timeout` / `connect_timeout` options; 64 MB response cap.
- Native HTTPS via OpenSSL on TLS-enabled builds (SNI, certificate chain
  and hostname verification on, OS trust store). zig release binaries
  remain TLS-less (recoverable error, documented).
- Registry fetches send `Cache-Control: no-cache` + `nocache` query
  parameter (`mz search`/`mz install` and the interpreter fallback).

### Performance
- Evaluator hot paths optimized (object shell pool, null/bool singletons,
  shared immutable scalars, interned env names, pooled env shells):
  1M-iteration float loop 1056 ms (task-start baseline) → ~104 ms;
  ~2.4x faster than the 3.4.0 measurement of the same suite; faster
  than Python 3.12 on 9 of 10 `bench/` workloads.

### Docs
- New `v35.html` page: every feature with runnable examples and the
  benchmark table; chips swept to v3.7.0; drawer links on all pages.

---
## [3.4.0] — 2026-10-26 — AI Diagnosis service switch

### Changed
- AI Diagnosis default service is now `blockrun.ai/api/v1/chat/completions`
  (model `nvidia/gpt-oss-20b`), verified anonymously reachable on
  2026-10-26. The "one request per 30 s per IP" claim (old provider) is
  removed from the docs; the limits section now describes the verified
  behavior instead.
- New `MOZHI_AI_MODEL` environment variable documented on
  `errors/ai-diagnosis.html` (mirrors `MOZHI_AI_ENDPOINT`).
- Version chips swept to v3.4.0; `errors/` regenerated from the
  interpreter registry via `scripts/gen_error_docs.py` (the per-code
  "since vX" chip is now an honest "verified on v3.4.0" chip).

## [3.3.0] — 2026-10-26 — Package manager docs

- New `packages.html`: install/manage/registry/create/publish guide with
  verification callout and official package cards; Packages link added to
  the drawer on all pages; v3.3.0 chip sweep; npm-package section on
  `install.html`; feature card on `index.html`.

## [3.2.0] — 2026-10-25 — Error Reference, AI Diagnosis docs & `mz`

### Added
- **Error reference regenerated from the interpreter registry**
  (`errors/`): one page per stable code (LEX/PARSE/NAME/RUNTIME/IMPORT/
  STDLIB/CLI) with trigger condition, root cause, minimal failing example,
  verified fix, suggested fix, related syntax/diagnostics, reference links
  and limitations — plus per-category pages (`lexer.html`, `parser.html`,
  `names.html`, `runtime.html`, `imports.html`, `standard-library.html`,
  `cli.html`, `types.html`, `compiler.html`) and a new index in the MD3
  design. Legacy `MZ1xxx–MZ4xxx` pages remain reachable
  (`errors/mz-legacy-index.html` keeps the old table).
- **`scripts/gen_error_docs.py`** generates every page from the C registry
  in `mozhi/interpreter/src/mz_diag.c` (single source of truth) and
  `--check` validates registry↔docs consistency (wired into the
  interpreter's `make test`).
- **AI Diagnosis documentation** (`errors/ai-diagnosis.html`): workflow,
  privacy guarantees, configuration table and honest limits of the free
  anonymous service.
- **`mz` short alias**: `install.sh` now symlinks `mz → mozhi` (identical
  behavior), detects and never overwrites a foreign `mz` executable, and
  the get-started hints mention both commands. VERSION bumped to v3.2.0;
  fixed the broken `\033[...]\033` ANSI escapes in installer messages.
- Site drawer now links to the Error reference from every page.

### Changed
- install.sh installs v3.2.0 binaries (diagnostics UI, AI Diagnosis,
  `mz` alias).

---

## [Unreleased]

### Added
- **npm distribution channel**: `npm install -g @crossberryweb/mozhi`
  installs the official `mozhi` command with the v3.1.1 static Linux
  x86_64/arm64 binaries bundled (sha256-verified against the release;
  LICENSE included for verbatim redistribution per §3c). The package
  lives under `npm/` in this repository; its version tracks the
  interpreter release.

---

## [v3.1.1] — 2026-10-25 — Interpreter release line + installer overhaul

### Fixed
- **`install.sh` installed the interpreter under the wrong name**
  (`mozhi-interpreter`), so the documented `mozhi` command was not
  available after installing. The interpreter now installs as `mozhi`
  with a `mozhi-interpreter` compatibility symlink; the installer also
  detects Termux/musl, warns when the install directory is not on
  `PATH`, and verifies with a real script run instead of the vacuous
  `/dev/stdin` pipe test (which read an empty program on every
  release since v2.4).
- **`install.ps1` downloaded a non-existent asset name**
  (`mozhi-windows-x86_64.exe`); it now fetches
  `mozhi-interpreter-windows-x86_64.exe`, tries the latest release
  with a Windows build and falls back to v2.5.0, installing as
  `mozhi.exe` (+ compatibility copy).
- **`install-fast.sh` pointed at release `v2.7.0`, which does not
  exist** — now pins `v2.6.0`; `install-tui.sh` no longer shadows the
  interpreter command (installs as `mozhi-tui`, pinned to `v2.5.0`).

### Added
- **Release v3.1.1** — first public release of the v3 interpreter line:
  fully static Linux binaries (musl, SQLite vendored, zero runtime
  dependencies) for x86_64 and arm64, covering glibc distros, Alpine
  and Termux with one binary. `install.sh` auto-falls back to the
  v2.5.0 assets on platforms without a v3.1.1 build (macOS, Windows).
- Interpreter-side fix shipped in this release: user variables and
  function parameters now shadow same-named builtins (`input`, `len`,
  `str`, ...). See the mozhi repo CHANGELOG for details.
- `MOZHI_INSTALL_DIR` environment override for all shell installers.

### Changed
- README "What's New" updated from v2.4.0 to v3.1.1 with a runnable
  web example; `install.html` manual installation rewritten for the
  single-static-binary layout (the old mozhi-pkg Python dispatcher
  flow is gone); INSTALL.md documents the dual command names and
  static builds.

---

## [v2.6.0] — 2026-08-03

### Added

- **mozhi-fast** — a faster optimized execution mode implementation of the Mozhi
  interpreter. Compiles Mozhi source to bytecode and executes it on a
  stack-based VM (memory-safe, 64-bit integers, ~1.3–1.6× faster than the C
  Mozhi execution engine).
  - Functions, recursion, closures, arrays (reference semantics), maps,
    `for-in`, `if`/`else`, `while`, c-style `for`, `match`
  - String/array methods and math builtins
  - Multi-line / trailing-comma array literals
  - Docs: `docs/mozhi-fast.md`; 
- **Documentation** for mozhi-fast in `docs/mozhi-fast.md`.

---

## [v2.4.0] — 2026-08-02

### Added

- **File I/O builtins**: `read_file(path)`, `write_file(path, content)`, `file_exists(path)`, `list_dir(path)`
- **Shell/System builtins**: `run(cmd)`, `shell(cmd)`, `run_mz(file)`, `run_c(file)`, `run_cpp(file)`, `run_py(file)`, `run_sh(file)`
- **HTTP static file serving**: `http_serve_file(path)`, `http_serve_static(path, dir)`, `http_content_type(path)`
- **HTTP multi-language**: `http_run_mz(path)`, `http_run_c(path)`, `http_run_py(path)`, `http_run_sh(path)`
- **Multi-language server example** (`multilang_server.mz`) — serves `index.html` + runs `.sh`/`.mz`/`.c`/`.py` via HTTP

## [v2.3.0] — 2026-08-02

### Added

- **Import system**: `import http from "mozhi-http"` (namespace), `import html` (wildcard), `import my from "mylib.mz"` (file path)
- **Auto-download**: libraries auto-download from GitHub to `./.mozhi/libs/` on first use
- **Smart search**: checks project-local `.mozhi/libs/` then global `~/.mozhi/libs/`
- **Module constants**: `math_utils.PI`, `math_utils.E`
- **New builtins**: `slice(start, end)`, `index(substring)`

## [v2.2.0] — 2026-08-02

### Added

- **Library package system**: `mozhi-registry.json` manifest with 5 official libraries
- **`mozhi add` / `mozhi update` commands** in TUI
- **Library CI workflow** that auto-builds and publishes libraries

## [v2.1.0] — 2026-08-01

### Added

- **Go TUI CLI** with glassmorphism UI (Bubble Tea, Lip Gloss)
- **Cross-compilation** with Zig for 7 interpreter targets + 5 TUI targets
- **GitHub Actions CI/CD** workflow


---

## [v1.0.0] — 2026-08-01

### Added

- **Initial public release** of the Mozhi programming language.
- **Cross-platform binaries** for 7 target platforms (built with `zig cc` as a cross-compiler):
  - `mozhi-interpreter-linux-x86_64` — Linux x86_64 (glibc, dynamically linked)
  - `mozhi-interpreter-linux-arm64` — Linux ARM64/aarch64 (glibc, dynamically linked)
  - `mozhi-interpreter-alpine-x86_64` — Alpine Linux x86_64 (musl, statically linked)
  - `mozhi-interpreter-alpine-arm64` — Alpine Linux ARM64 (musl, statically linked)
  - `mozhi-windows-x86_64.exe` — Windows 10/11 x86_64 (statically linked)
  - `mozhi-interpreter-macos-x86_64` — macOS Intel (Darwin)
  - `mozhi-interpreter-macos-arm64` — macOS Apple Silicon M1/M2/M3/M4 (Darwin)
- **Termux (Android) support** — works natively via the static musl build (`mozhi-interpreter-alpine-arm64` for Android phones, `mozhi-interpreter-alpine-x86_64` for x86 emulators). No `proot` or `proot-distro` needed.
- **Universal `install.sh` installer** for Linux / macOS / WSL / Termux — auto-detects OS, architecture, and libc, then downloads the correct binary.
- **`install.ps1` PowerShell installer** for native Windows 10/11 — installs to `%USERPROFILE%\.mozhi\bin\` and adds it to the user `PATH`.
- **Lexer** supporting identifiers, integers, floats, strings, booleans, `null`, keywords, operators, and comments.
- **Parser** producing an Abstract Syntax Tree (AST) for the entire language.
- **Mozhi execution engine** evaluating the AST directly.
- **Variables**:
  - `var` — mutable variable declaration
  - `fix` — immutable constant declaration
  - `let` — alternative mutable declaration (alias for `var`)
  - `const` — alternative constant declaration (alias for `fix`)
- **Functions**:
  - `func` — named function declaration
  - `fn` — anonymous function expression
  - Closures (functions capture their enclosing scope)
  - Higher-order functions (functions as arguments and return values)
  - Recursion
- **Classes**:
  - `class` keyword for class declaration
  - `init` constructor
  - `self` reference within methods
  - Instance variables via `self.var = value`
  - Method calls on instances
- **Arrays**:
  - Literal syntax `[1, 2, 3]`
  - Index access `arr[i]`
  - Mixed-type arrays
  - `push(arr, val)` — add element
  - `pop(arr)` — remove and return last element
  - `len(arr)` — get array length
  - `join(arr, sep)` — join elements with separator
- **Control Flow**:
  - `if` / `elseif` / `else` / `end`
  - `while` / `end`
  - `for var i = 0; i < n; i = i + 1:` / `end`
  - `for var item in arr:` / `end`
  - `match` / `case` / `default` / `end`
  - `break` — exit loop
  - `continue` — skip to next iteration
- **Operators**:
  - Arithmetic: `+`, `-`, `*`, `/`, `%`, `**` (power), unary `-`
  - Comparison: `==`, `!=`, `<`, `>`, `<=`, `>=`
  - Logical: `and`, `or`, `not`
  - String concatenation via `+`
- **Built-in Functions**:
  - `echo(...)` and `print(...)` — print values to stdout
  - `input(prompt)` — read input from stdin
  - `len(x)` — length of array or string
  - `typeof(x)` — type name as string
  - Type conversions: `int(x)`, `float(x)`, `string(x)`
  - Array operations: `push(arr, val)`, `pop(arr)`, `join(arr, sep)`
  - Math: `sqrt(x)`, `abs(x)`, `floor(x)`, `ceil(x)`
- **Comments**: Single-line comments with `#`.
- **REPL**: Interactive Read-Eval-Print Loop.
- **File Execution**: Run Mozhi scripts from `.mz` files.
- **Makefile**: Standard build system with `make`, `make clean`, `make run`, `make repl`, `make file` targets.

### Documentation

- **README.md** — Project overview and quick start.
- **INSTALL.md** — Installation guide for Linux, macOS, and Windows.
- **USAGE.md** — Usage guide covering REPL, file execution, and language basics.
- **LANGUAGE_REFERENCE.md** — Complete language reference.
- **FAQ.md** — Frequently asked questions.
- **CHANGELOG.md** — This file.

### Known Limitations

- **Single-threaded** execution only.
- **No file I/O** (file reading/writing not yet supported).
- **No networking** capabilities.
- **No module system** (the `use` keyword is reserved but not implemented).
- **No exception handling** (runtime errors halt execution).
- **No class inheritance**.
- **No string interpolation** in the current form (use `string()` and `+`).
- **Reserved but unimplemented keywords**: `async`, `await`, `this`, `new`, `use`.
- **Supported platforms**: Linux x86_64 (glibc), Linux ARM64 (glibc), Alpine Linux x86_64 (musl, static), Alpine Linux ARM64 (musl, static), Termux on Android ARM64/x86_64 (via static musl build), macOS Intel (x86_64), macOS Apple Silicon (ARM64), Windows 10/11 x86_64. macOS/Windows native builds work without WSL/Docker. Other platforms (FreeBSD, OpenBSD, Linux 32-bit, Windows ARM64) are not yet supported.

---

## Version History

| Version | Release Date | Notes |
|---------|--------------|-------|
| v1.0.0  | 2026-08-01   | Initial public release |

---

## How to Read This Changelog

- **Added** — New features
- **Changed** — Changes to existing functionality
- **Deprecated** — Soon-to-be removed features
- **Removed** — Removed features
- **Fixed** — Bug fixes
- **Security** — Security-related fixes

---

For the full release history and binary downloads, visit the
[Releases page](https://github.com/crossberry-in/mozhi-doc/releases).
