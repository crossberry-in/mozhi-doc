# Mozhi Programming Language

<div align="center">

**A simple, beginner-friendly programming language with a clean and expressive syntax.**

[![License: Proprietary](https://img.shields.io/badge/License-Proprietary-red.svg)](LICENSE)
[![Platform: Linux](https://img.shields.io/badge/Platform-Linux%20%7C%20macOS%20%7C%20Windows%20%7C%20Termux-blue.svg)](#supported-platforms)
[![Version: v3.11.0](https://img.shields.io/badge/Version-v3.11.0-green.svg)](https://github.com/crossberry-in/mozhi-doc/releases)

</div>

---

## Overview

> **Native 3.11.0 status:** The experimental native toolchain currently has a deliberately limited scalar feature set plus stdin source execution. Legacy interpreter features described elsewhere in this README are not automatically supported by the native 3.11.0 pipeline. See the [3.11.0 roadmap](docs/ROADMAP.md) for verified scope and planned work.

**Mozhi** is a lightweight, beginner-friendly scripting language with its own unique syntax. It is designed for learning, rapid prototyping, automation, and building applications. Mozhi supports variables, constants, functions, closures, classes, arrays, and a rich set of built-in functions.

> **New in v3.0:** Mozhi is now a **full-stack language**. The interpreter ships a native HTTP server, HTML template engine, JSON stack, sandboxed filesystem module, and SQLite database — server-side web development in pure Mozhi with zero external runtimes. See the [Web Server Guide](docs/WEB_GUIDE.md).

## Documentation

- **[Mozhi 3.11.0 Roadmap](docs/ROADMAP.md)** — verified native baseline, current limitations, and phased future plan
- **[Detailed 3.11.0 Future Plan](docs/FUTURE_3_11.md)** — language/runtime architecture, security, MZX, libraries, testing, and acceptance criteria

- **[Installation Guide](INSTALL.md)** — How to install Mozhi on your system
- **[Usage Guide](USAGE.md)** — How to use the Mozhi interpreter (REPL, files, examples)
- **[Language Reference](LANGUAGE_REFERENCE.md)** — Complete language syntax and features
- **[Web Server Guide](docs/WEB_GUIDE.md)** — **NEW in v3.0:** native HTTP server, templates, JSON, fs, SQLite — full-stack development in pure Mozhi
- **[Native Build Guide](docs/BUILD.md)** — Build standalone native executables with `mz build` and native package workflows
- **[App Guide](docs/APP_GUIDE.md)** — Create, build, install, and open Mozhi app packages
- **[Chart Gallery](docs/chart-gallery.html)** — 33 chart types of mozhi-mini vs mozhi-fast benchmarks
- **[Packages](docs/packages.md)** — install packages from the registry, NxMirror, GitHub, or local archives
- **[Native Build Guide](docs/BUILD.md)** — build standalone native executables and native packages
- **[App Guide](docs/APP_GUIDE.md)** — create, build, install, and launch Mozhi app packages
- **[Examples](examples/)** — Sample Mozhi programs to learn from
- **[FAQ](FAQ.md)** — Frequently asked questions

---

## What's New in v3.1.1

### Native Full-Stack Platform
```mozhi
import web

let app = web.create({ log: true })

app.get("/", fn(req, res) {
    return res.html("<h1>Hello from Mozhi</h1>")
})

app.get("/api/health", fn(req, res) {
    return res.json({ status: "ok", lang: "Mozhi" })
})

app.listen("127.0.0.1", 8080)
```
Native HTTP server, sandboxed filesystem module, SQLite database, a
template engine, `json_encode/decode`, `http_get/post`, and
`map/filter/reduce` — zero external dependencies, fully static binaries.

### Identifier Shadowing Fix (v3.1.1)
User variables and function parameters now correctly shadow same-named
builtins (`input`, `len`, `str`, ...). Previously a parameter named
`input` silently resolved to the builtin function object.

### Runnable Examples
Browse the [examples gallery](https://crossberry-in.github.io/mozhi-doc/examples.html)
— every snippet is verified against the v3.1.1 interpreter, from
`basics_hello.mz` to a cookie-session `web_api.mz`.

### Smart Imports (v2.3.0+)
```mozhi
import html                        # wildcard (func() directly)
import http from "mozhi-http"      # namespace (http.func())
import my from "mylib.mz"          # file path (my.func())
```
Libraries can be resolved automatically on import. For explicit package installation, use `mz install` (see the [Packages Guide](docs/packages.md)).

### HTTP Static File Serving
```mozhi
import http from "mozhi-http"

fn handler(method, path) {
    # Serve index.html for /, style.css for /style.css, etc.
    return http.http_serve_static(path, "public")
}

server = http.http_start(8080)
http.http_serve_loop(server, handler)
```

### Library Package System
5 official libraries (112 functions total):
- `mozhi-html` — 38 HTML generators
- `mozhi-http` — 15+ HTTP server utilities
- `mozhi-json` — 14 JSON encode/decode helpers
- `mozhi-math-utils` — 24 math functions + PI, E
- `mozhi-strings` — 21 string manipulation functions

Install with: `mz install mozhi-http` (or use `import http from "mozhi-http"` when automatic import resolution is available).

---

## Quick Start

### 1. Install

**Option A — npm** (Linux x86_64 / ARM64 — bundles the official static binary, no postinstall downloads):

```bash
npm install -g @crossberryweb/mozhi
```

**Option B — install script** (Linux / macOS / WSL / Termux, auto-detects platform and architecture):

```bash
curl -fsSL https://github.com/crossberry-in/mozhi-doc/raw/main/install.sh | bash
```

**Windows** (PowerShell):

```powershell
irm https://github.com/crossberry-in/mozhi-doc/raw/main/install.ps1 | iex
```

### 2. Verify

```bash
mozhi --version
# or simply:
mozhi
```

You should see the Mozhi REPL prompt.

### 3. Hello, World!

Create a file `hello.mz`:

```mozhi
echo "Hello, World!"
```

Run it:

```bash
mozhi hello.mz
```

Output:
```
Hello, World!
```

---

## Package Manager

Install packages from the existing registry, with NxMirror fallback when a
package is not found. You can also select NxMirror explicitly, install an
exact version, use GitHub release packages, or install local package files.

```bash
mz install <name>                   # Existing registry, then NxMirror if absent
mz install nx:<name>                # Explicitly select NxMirror
mz install nx:<name>@1.2.0 --local  # Pin an exact NxMirror version
mz install @owner/repo              # GitHub release package
mz install ./tool.mz.pkg.zip        # Local package archive
mz install ./package-directory     # Local source package

mz list
mz uninstall <name>
```

See the [Packages Guide](docs/packages.md) for package sources, version
selection, local installation, and import behavior.

## Native Build

> **Experimental 3.11.0 CLI:** For the current native `.mzx` workflow, build and run with `mz build program.mz -o program.mzx` and `mz run program.mzx`. For stdin builds, use `mz build - -o program.mzx < program.mz`. A host-native standalone executable, when produced by the selected build target, can be launched with `./program`; do not run an `.mzx` container as `./program`.

See the [Native Build Guide](docs/BUILD.md#mozhi-3110-experimental-native-cli-build-and-run) for the exact commands, stdin examples, and distinction between MZX files and standalone executables.

Mozhi projects can select a build mode and output path in `mozhi.toml`:

```toml
[build]
mode = "native"                 # "native" or "interpreter"
output = "dist/release/calculator"
release = true
```

Build and run the configured project:

```bash
mz build
./dist/release/calculator
mz run
```

Override the build settings for an individual build:

```bash
mz build --mode native --debug -o debug/calculator
mz build --mode interpreter -o dist/calculator.mz
```

Native package builds can include a declared executable:

```toml
[package]
name = "calculator"
version = "0.1.0"
entry = "src/mod.mz"
binary = "dist/release/calculator"
```

Build and publish using the native package workflow:

```bash
mz pkg build . --native
mz pkg publish . --native
mz install ./calculator.mz.pkg.zip --local
./.mozhi/pkg/calculator/dist/release/calculator
```

The executable is a standalone program artifact; it is not currently an
importable Mozhi module. Native builds may support a subset of the language.
See the [Native Build Guide](docs/BUILD.md) for requirements and limitations.

## Mozhi App Workflow

Create, build, install, and open an app package:

```bash
mz app new counter --id in.crossberry.counter --label Counter
mz app build counter
mz app install counter/dist/counter-0.1.0.pkg
mz app open in.crossberry.counter
mz app home
```

The package filename should match the artifact produced by the app build.
See the [App Guide](docs/APP_GUIDE.md) for the complete workflow.

---

## Features

- **Simple Syntax** — Clean, Python-like syntax with `end` keyword instead of indentation
- **Variables** — Mutable `var` and immutable `fix` declarations
- **Functions** — Named functions (`func`) and anonymous functions (`fn`)
- **Closures** — Functions capture their enclosing scope
- **Classes** — Object-oriented programming with `class`, `self`, and methods
- **Arrays** — Ordered, mutable collections with `push`, `pop`, `len`
- **Control Flow** — `if/elseif/else`, `while`, `for`, `for-in`, `match`
- **Built-ins** — `echo`, `input`, `len`, `typeof`, `int`, `float`, `string`, `sqrt`, `abs`, `floor`, `ceil`, and more
- **String Interpolation** — Embed expressions inside strings
- **Cross-Platform** — Runs on Linux (glibc and musl/Alpine), macOS (Intel and Apple Silicon), Windows (10/11 x86_64), and Termux on Android

---

## Supported Platforms

The installer auto-detects your OS, architecture, and libc, then downloads the correct binary.

| Platform | Architecture | Libc | Asset name | Status |
|----------|--------------|------|------------|--------|
| Linux (Ubuntu, Debian, Fedora, Arch) | x86_64 | glibc | `mozhi-interpreter-linux-x86_64` | ✅ Supported |
| Linux (Raspberry Pi 4/5, ARM servers) | ARM64 (aarch64) | glibc | `mozhi-interpreter-linux-arm64` | ✅ Supported |
| Alpine Linux | x86_64 | musl (static) | `mozhi-interpreter-alpine-x86_64` | ✅ Supported |
| Alpine Linux | ARM64 (aarch64) | musl (static) | `mozhi-interpreter-alpine-arm64` | ✅ Supported |
| Termux on Android | ARM64 (aarch64) | bionic (static musl) | `mozhi-interpreter-alpine-arm64` | ✅ Supported |
| Termux on Android | x86_64 | bionic (static musl) | `mozhi-interpreter-alpine-x86_64` | ✅ Supported |
| macOS (Intel) | x86_64 | Darwin | `mozhi-interpreter-macos-x86_64` | ✅ Supported |
| macOS (Apple Silicon M1/M2/M3/M4) | ARM64 | Darwin | `mozhi-interpreter-macos-arm64` | ✅ Supported |
| Windows 10/11 | x86_64 | MSVCRT | `mozhi-windows-x86_64.exe` | ✅ Supported |

> **Note for Termux users:** Mozhi uses static musl binaries which run natively in Termux — no `proot` needed. Just run the install command above.
>
> **Note for Windows users:** You can run Mozhi natively (via `mozhi.exe` in PowerShell/CMD) or via WSL (using the Linux x86_64 build). Both work.
>


---

---

## Community

- **Report bugs:** [Open an issue](https://github.com/crossberry-in/mozhi-doc/issues)
- **Request features:** [Open an issue](https://github.com/crossberry-in/mozhi-doc/issues)
- **Discussions:** [GitHub Discussions](https://github.com/crossberry-in/mozhi-doc/discussions)

---

---

<div align="center">

**Mozhi** — Crafted with care for learners and tinkerers.

</div>
