---
title: Package manager
description: Package sources, Git-based installation, and package publishing workflow.
section: Development
icon: git
order: 12
---
Mozhi package management is being developed as a layer around the language's module system and the MZX 2.0 packaging toolchain. The documentation distinguishes the desired workflow from commands that are already present in a released CLI.

## Current status

Package management milestones **M1 and M2 shipped in [Mozhi 3.14.0-alpha.1](https://github.com/crossberry-in/mozhi-doc/releases/tag/v3.14.0-alpha.1)** (a prerelease; install it with `--version v3.14.0-alpha.1`). That release includes:

- `mz install` from Git (`github:<user>/<repo>`, `@vX.Y.Z` tags, `#branch`, `#<commit>`, HTTPS URLs, local directories, local `.tar.gz` archives), `mz uninstall`, `mz update`, `mz list`, `mz search`, `mz info`, `mz pkg create/build/verify/inspect/clean`, and `mz cache info/clean`.
- `mozhi.toml` manifests, `~/.mozhi/packages` storage (override with `MOZHI_PACKAGES`), a Git clone cache, `installed.toml`, and a project `mozhi.lock` with resolved commits.
- Package imports in the interpreter: `import pkg`, `import pkg as alias`, and `from pkg import fn`, with `pub fn` export visibility — private symbols are a PKG011 error, missing exports a PKG010 error, and PKG001–PKG016 are registered with `mz explain`.
- Recursive dependency installation with cycle detection (PKG006) and conflict detection (PKG015).

Still PLANNED for a later 3.14.0 alpha: library **MZX artifacts** (`mz pkg build --format mzx` reports a structured error today and `--format source` validates the package), portable MZX bundling of package dependencies, and registry-backed `mz list --available` beyond the cached index. The interpreter is the first execution target; other engines follow the same milestone rules.

Install the reference package with the released CLI:

```bash
mz install github:crossberry-in/mz-math
```

```text
import math
print(math.add(10, 20))     # 30
print(math.multiply(5, 6))  # 30
```

## CLI surface

| Command group | Commands | Purpose |
| --- | --- | --- |
| Package management | `mz install`, `mz uninstall`, `mz update`, `mz list`, `mz search`, `mz info` | Install from Git or local sources, inspect, update, remove |
| Package authoring | `mz pkg create`, `mz pkg build`, `mz pkg verify`, `mz pkg inspect`, `mz pkg clean` | Scaffold, build, verify, and inspect packages |
| Cache | `mz cache clean`, `mz cache info` | Inspect and reclaim the local package cache |

## Package sources

The installer accepts these source forms:

| Form | Example | Resolves to |
| --- | --- | --- |
| GitHub shorthand | `github:user/package` | Default branch of the repository |
| Tag pin | `github:user/package@v1.0.0` | The release tag |
| Branch pin | `github:user/package#main` | The branch head at install time |
| Commit pin | `github:user/package#<sha>` | The exact commit |
| HTTPS URL | `https://git.example.com/user/package.git` | The repository |
| Prefixed URL | `git+https://…` | The repository, Git transport forced |
| Local directory | `./my-package` | A source tree on disk |
| Local archive | `./my-package.tar.gz` | A packaged source tree |

Version pins are preferred over moving branches: reproducible builds need immutable revisions.

## Manifest and layout

Every package declares itself with a `mozhi.toml` manifest:

```toml
[package]
name = "math"
version = "1.0.0"
description = "Math utilities"
main = "src/main.mz"
type = "library"

[dependencies]
```

The manifest is validated before use: package name, semantic version, entry point, and dependency declarations are checked, and a malformed manifest is rejected with a structured error instead of a partial install. Optional fields stay optional.

Installed packages live under a per-user root (configurable through an environment variable, never a hard-coded absolute path):

```text
~/.mozhi/
├── packages/<package>/
│   ├── mozhi.toml
│   ├── src/
│   └── build/<package>.mzx
├── cache/
│   ├── git/
│   └── mzx/
├── registry/
└── installed.toml
```

## Package imports

Once a package is installed, the module resolver finds it through a fixed priority: installed packages first (a package named `math` shadows the builtin `math` module until the package is uninstalled), then project-local files and libraries, then the standard library, with network registry lookup as the last resort. The import forms:

```text
import math                    # namespace: math.add(10, 20)
import math as m               # alias: m.add(10, 20)
from math import add, multiply # selective import of named functions
```

Only public symbols cross the package boundary. A `pub fn` is importable; a plain `fn` is private to its module, and importing it is a structured error, not a silent success. Export metadata lists public symbols only.

## Build artifacts

Two artifact kinds are planned, both reusing the existing MZX 2.0 container format rather than introducing a second one. Source validation builds (`--format source`) are available today; the library MZX encoder ships in a later 3.14.0 alpha:

- **Library MZX** — `mz pkg build math --format mzx` produces `build/math.mzx`: package name and version, format and runtime ABI versions, module metadata, an export symbol table with function signatures, and integrity information. Import resolution can use the verified library artifact directly.
- **Portable executable MZX** — `mz build app.mz --format mzx --mode portable` bundles the application plus every package module and transitive dependency, so the app runs offline on a machine without `~/.mozhi/packages`.

A build writes its artifact atomically: a failed build never replaces the last good artifact. Verification checks integrity and runtime ABI compatibility before an artifact is used; an executable MZX is never imported as a library.

## Dependencies and the lock file

Dependency resolution is recursive and deterministic: tags and commits resolve to exact revisions, cycles are detected and reported (PKG006), duplicate requirements are deduplicated, and conflicts produce structured errors instead of guesses (PKG015). The result is recorded in `~/.mozhi/installed.toml` with name, version, source, resolved commit, and install time; projects get a `mozhi.lock` pinning the packages installed during that run. A project with a lock file rebuilds the same dependency tree from any machine. Artifact integrity hashes and runtime ABI compatibility columns arrive with the MZX library encoder.

## Update and uninstall

`mz update <package>` refreshes one package; `mz update --all` refreshes every installed package. Uninstalling a package that another installed package depends on is refused with a clear error. Updates preserve project lock files and update dependency metadata.

## Publishing workflow

Publishing stays a manual Git operation — the toolchain never pushes on your behalf:

1. `mz pkg create mypackage` scaffolds the manifest, source, and tests.
2. Implement the package and its tests.
3. Build and verify locally: `mz pkg build`, `mz pkg verify`, `mz pkg inspect`.
4. Commit and tag the repository (`v1.0.0`).
5. Push to GitHub or any Git host.

Consumers then run `mz install github:user/mypackage@v1.0.0`. A repository may also ship a pre-built MZX artifact; the installer verifies its manifest, integrity, format, and ABI before preferring it over a source build, and falls back to a source build when the artifact is missing or incompatible.

## Security rules

Package installation must never execute arbitrary repository scripts as part of fetching or resolving a package. Concretely: package source code, shell scripts, install hooks, and manifest-provided commands are never run automatically. Git URLs are validated, archive extraction rejects path traversal and unsafe entries, installed trees are checked for unexpected symlinks, installs are atomic, MZX artifacts are integrity- and ABI-checked before use, and error messages never expose credentials or tokens.

## Error reference

Structured package errors follow the unified diagnostics registry, each with a code, a cause, and a suggested fix:

| Code | Meaning |
| --- | --- |
| PKG001 | Installation failed |
| PKG002 | Invalid manifest |
| PKG003 | Package not found |
| PKG004 | Dependency resolution failed |
| PKG005 | Version not found |
| PKG006 | Circular dependency |
| PKG007 | Git unavailable |
| PKG008 | Package already installed |
| PKG009 | Package import failed |
| PKG010 | Exported symbol not found |
| PKG011 | Private symbol access |
| PKG012 | MZX verification failed |
| PKG013 | Runtime ABI mismatch |
| PKG014 | Invalid library package |
| PKG015 | Dependency conflict |
| PKG016 | Package integrity failure |

## Implementation milestones

| Milestone | Scope | Status |
| --- | --- | --- |
| M1 Package infrastructure | Manifest parser, package root, Git URL parser and installer, CLI commands | Shipped in 3.14.0-alpha.1 |
| M2 Source imports | Module resolution, `pub` visibility, namespace, alias, and selective imports, dependency resolution | Shipped in 3.14.0-alpha.1 |
| M3 MZX libraries | Library artifacts, export symbol metadata, ABI checks, loaders | Planned (next alpha) |
| M4 Build integration | Source and MZX package builds, native builds with dependencies, portable bundling, offline execution | Partial: source builds and offline install shipped; MZX bundling planned |
| M5 Quality and release | Security tests, platform validation, performance, documentation, regression, version bump | In progress |

Core test suites (26 package-manager checks plus the resolver suite) use temporary local Git repositories, so the package tests do not require network access.

## Related documentation

Read [imports and modules](/docs/imports/) for the language-level module interface, [errors](/docs/errors/) for the structured diagnostics registry, and [installation](/docs/installation/) for installing a Mozhi distribution.
